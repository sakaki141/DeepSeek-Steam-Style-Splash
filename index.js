/**
 * Host half of the deepseek-splash bundle.
 *
 * Validates the plugin config, decides whether the splash must stay suspended
 * (a configured conflict is installed and enabled), and serves that decision to
 * the Client half over one read-only Web route. The animation itself lives in
 * client.js.
 */
import { createRequire } from 'node:module'

const require = createRequire(import.meta.url)

/** The Client half reads this exact path, relative to the page base. */
const RUNTIME_PATH = '/deepseek-splash/runtime'
const DEFAULT_FADE_MS = 350

/** Event the injected boot layer listens for; the Client half fires it once the real overlay paints. */
const MOUNTED_EVENT = 'dsh-splash:mounted'
/** Static boot layer lifetime when the real overlay never mounts (ms). */
const BOOT_LAYER_TIMEOUT_MS = 15000

/**
 * Index rows that cover the app from the index's first paint until the real
 * overlay mounts, which is the interval the plugin's own slot cannot cover.
 *
 * The row text is this module's own constant: `style`/`script`/`html` rows are
 * not text-escaped by the index renderer, so no user or config data goes in.
 * The only configuration that reaches them is a fixed #000/#fff choice.
 *
 * @param settings - normalized plugin config.
 * @returns one style, one body div, and one body script row.
 */
function bootLayerRows(settings) {
  const background = settings.followTheme ? 'var(--dsh-boot-bg,#000)' : '#000'
  const css = [
    '#dsh-boot-splash{position:fixed;top:0;right:0;bottom:0;left:0;z-index:2147482999;',
    `background:${background};pointer-events:none;`,
    `animation:dsh-boot-splash-hide 0s linear ${BOOT_LAYER_TIMEOUT_MS}ms forwards}`,
    settings.followTheme ? 'body[data-ds-dark-theme] #dsh-boot-splash{background:#000}' : '',
    '@keyframes dsh-boot-splash-hide{to{visibility:hidden}}',
  ].join('')
  const script = [
    "(function(){var l=document.getElementById('dsh-boot-splash');if(!l)return;var done=false;",
    "function remove(){if(done)return;done=true;l.remove()}",
    `document.addEventListener('${MOUNTED_EVENT}',remove);setTimeout(remove,${BOOT_LAYER_TIMEOUT_MS})})()`,
  ].join('')
  return [
    { kind: 'style', text: css },
    { kind: 'html', placement: 'body', html: '<div id="dsh-boot-splash" aria-hidden="true"></div>' },
    { kind: 'script', placement: 'body', text: script },
  ]
}

/**
 * Schemastery supplies the native Config form (the Settings page renders a form
 * from it). A locally linked bundle directory cannot resolve it, so the plugin
 * falls back to a plain Standard Schema that still validates and normalizes the
 * same fields.
 */
function loadSchemastery() {
  try {
    const Schema = require('@deepseek-ai/schemastery')
    return typeof Schema?.object === 'function' ? Schema : undefined
  } catch {
    return undefined
  }
}

const Schema = loadSchemastery()

/** Normalize one raw config object; invalid fields fall back to their defaults. */
function normalizeConfig(raw) {
  const input = raw !== null && typeof raw === 'object' ? raw : {}
  const fadeMs = Number.isFinite(input.fadeMs) ? Math.max(250, Math.round(input.fadeMs)) : DEFAULT_FADE_MS
  const conflicts = Array.isArray(input.conflicts)
    ? input.conflicts.filter(name => typeof name === 'string' && name !== '')
    : []
  return { fadeMs, conflicts, followTheme: input.followTheme !== false }
}

/** Validation-only schema used when native Schemastery is unavailable. */
const fallbackConfig = {
  '~standard': {
    version: 1,
    vendor: 'deepseek-splash',
    validate(value) {
      if (value !== undefined && (value === null || typeof value !== 'object')) {
        return { issues: [{ message: 'the plugin config must be an object' }] }
      }
      const input = value ?? {}
      if (input.fadeMs !== undefined && !Number.isFinite(input.fadeMs)) {
        return { issues: [{ message: 'fadeMs must be a number', path: ['fadeMs'] }] }
      }
      if (input.conflicts !== undefined && !Array.isArray(input.conflicts)) {
        return { issues: [{ message: 'conflicts must be an array of package names', path: ['conflicts'] }] }
      }
      if (input.followTheme !== undefined && typeof input.followTheme !== 'boolean') {
        return { issues: [{ message: 'followTheme must be a boolean', path: ['followTheme'] }] }
      }
      return { value: normalizeConfig(input) }
    },
  },
}

export const Config = Schema === undefined
  ? fallbackConfig
  : Schema.object({
      fadeMs: Schema.number().min(250).default(DEFAULT_FADE_MS),
      conflicts: Schema.array(String).default([]),
      followTheme: Schema.boolean().default(true),
    })

/**
 * The Host half only exists to answer the Client half over the Web server, so
 * it waits for that service instead of mounting before it can serve the route.
 */
export const inject = ['webServer']

/**
 * Resolve the state the Client half needs before it renders anything.
 *
 * A configured conflict that is installed and enabled suspends the splash; a
 * failure while reading the plugin inventory also suspends it, because a
 * splash that cannot prove it is safe should not cover the app.
 */
async function resolveRuntime(ctx, config) {
  const base = { fadeMs: config.fadeMs, followTheme: config.followTheme }
  try {
    if (config.conflicts.length === 0) return { suspended: false, reason: null, ...base }
    const pluginManager = ctx.get('pluginManager')
    if (pluginManager === undefined || typeof pluginManager.listPlugins !== 'function') {
      return { suspended: true, reason: 'inventory-unavailable', ...base }
    }
    const plugins = await pluginManager.listPlugins()
    const hit = (Array.isArray(plugins) ? plugins : [])
      .find(plugin => plugin?.enabled !== false && config.conflicts.includes(plugin?.moduleName))
    return hit === undefined
      ? { suspended: false, reason: null, ...base }
      : { suspended: true, reason: `conflict:${hit.moduleName}`, ...base }
  } catch (error) {
    console.warn(`deepseek-splash: runtime state unavailable, splash suspended: ${String(error)}`)
    return { suspended: true, reason: 'state-unavailable', ...base }
  }
}

/** Answer the Client half's one GET with a non-cacheable JSON object. */
async function serveRuntime(ctx, config) {
  const runtime = await resolveRuntime(ctx, config)
  return new Response(JSON.stringify(runtime), {
    status: 200,
    headers: {
      'content-type': 'application/json; charset=utf-8',
      'cache-control': 'no-store',
    },
  })
}

export function apply(ctx, config) {
  const settings = normalizeConfig(config)
  const webServer = ctx.get('webServer')
  if (webServer === undefined || typeof webServer.register !== 'function') {
    console.warn('deepseek-splash: no Web server in this composition, splash stays suspended')
    return
  }
  ctx.effect(() => webServer.register({
    kind: 'exact',
    path: RUNTIME_PATH,
    resource: () => serveRuntime(ctx, settings),
  }), 'deepseek-splash/runtime-route')
  // Cover the interval before the Client half can mount. A configured conflict
  // may suspend the splash, and the index render cannot await that check, so
  // the injected layer is only used when there is nothing to check.
  ctx.on('webserver/index-inject', (table) => {
    if (!Array.isArray(table) || settings.conflicts.length !== 0) return
    table.push(...bootLayerRows(settings))
  })
}
