# DeepSeek Steam Style Splash

为 [DeepSeek Harness](https://github.com/deepseek-ai/DeepSeek-Harness)（DSH）提供 **复刻 Steam 大屏幕模式（Big Picture Mode）的全屏启动画面**：圆环与球拍、乒乓弹跳的蓝球穿环而入，最后定格为虎鲸与打字机标题。

> 预览动图见 [`docs/preview.webp`](docs/preview.webp)（真实动画 960×450 逐帧渲染，循环播放）。

## 特性

- **复刻 Steam 大屏幕模式启动动画**：还原 Steam Big Picture Mode 的开场动画（圆环、乒乓蓝球、打字机标题）。
- **任意键 / 点击跳过**：按任意键（修饰键除外）或点击画面即跳过；自然播完与跳过都按 `fadeMs` 渐出后卸载。
- **主题跟随**：深色（黑底白字）与浅色（白底黑字）两档自动跟随 DSH 主题，可用 `followTheme=false` 强制深色。
- **盖住启动 spinner**：通过官方 `webserver/index-inject` 通道，在 React 首帧之前铺满静态覆盖层，遮住初始化转圈。
- **自适应 GPU**：硬件加速走 60fps + `desynchronized`；软件光栅自动降到 30fps 并压低 DPR，弱机不卡顿。
- **冲突让位**：`conflicts` 名单里的插件一旦启用，本插件自动挂起、不遮挡对方界面。

## 安装

### 方式一：插件市场一键安装（推荐）

1. 打开 DeepSeek Harness 的 **插件（Plugins）** 页面，在「实验性插件」中开启 **Custom plugin indexes（自定义插件索引）**，此时会出现 **发现（Discover）** 标签。
2. 进入 **Discover** → **添加索引源（Add index source）**，粘贴：

   ```
   https://cdn.jsdelivr.net/gh/sakaki141/DeepSeek-Steam-Style-Splash@main/index.json
   ```

   GitHub 直连也可用（视网络而定）：

   ```
   https://raw.githubusercontent.com/sakaki141/DeepSeek-Steam-Style-Splash/main/index.json
   ```

3. 搜索 **DeepSeek Steam Style Splash**，点击 **安装（Install）** 并确认，即完成安装与启用。

### 方式二：命令行一句安装

```bash
dsh plugin --profile desktop add "github:sakaki141/DeepSeek-Steam-Style-Splash"
```

`dsh` 会自动把本 bundle 追加到 profile 并启用；本包是纯 JS、无构建脚本，无需额外放行。需要固定版本时加 commit 后缀：

```bash
dsh plugin --profile desktop add "github:sakaki141/DeepSeek-Steam-Style-Splash#<commit>"
```

### 方式三：本地目录

```bash
dsh plugin --profile desktop add ./deepseek-splash
```

## 使用

- 安装启用后，刷新页面或重启 DSH，应用加载完成即全屏播放约 7 秒开场动画。
- 播放中按任意键或点击画面，立即跳过并渐出。

## 配置

在 profile 的 `cordis.patch.yml` 里给 `deepseek-splash` 行加 `config`：

```yaml
- id: deepseek-splash
  config:
    fadeMs: 350        # 渐出时长（毫秒），最小 250
    conflicts: []      # 同类型插件包名名单；命中已启用则本插件挂起
    followTheme: true  # true 跟随深/浅主题，false 强制深色
```

## 兼容性

`engines.dsh` 声明为 `>=0.2.2-rc.5`：低于该版本的 DSH 会直接拒绝安装/启用（版本不兼容时不启用），更高版本（含后续 minor/major 更新）允许加载；若将来确认某个新版本确实不兼容，再收紧范围即可。

## 仓库结构

| 路径 | 说明 |
|---|---|
| `package.json` | bundle 清单（`dsh.bundle` / `dsh.client` / `engines.dsh`） |
| `cordis.patch.yml` | 插入 Host 插件行 |
| `index.js` | Host 半：配置校验、冲突检测、Web 路由、启动覆盖层注入 |
| `client.js` | Client 半：动画 + `shell.overlay` 注册 + 跳过/渐出/主题 |
| `locale/` | 标题与描述（英文 / 中文） |
| `docs/` | 详情页单图与预览 |
| `icon.svg` | 插件图标 |
| `index.json` | 插件市场索引（format 1） |

## 许可证

[MIT](LICENSE)

> 动画复刻自 Steam 大屏幕模式（Big Picture Mode）的启动动画，图标取自 DeepSeek 官方；本插件代码以 MIT 授权。
