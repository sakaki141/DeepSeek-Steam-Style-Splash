/**
 * Client half of the deepseek-splash bundle.
 *
 * Registers a full-screen Canvas startup animation into the frame-wide
 * `shell.overlay` slot. The animation body is the original
 * `deepseek-harness-splash.html` script moved into `createSplash(canvas, palette)`;
 * only the canvas lookup, the debug/seek bootstrap and the palette source changed.
 */
window.__ModuleLoader__.load({
  id: 'deepseek-steam-style-splash',
  factory(require) {
    const React = require('react')
    const h = React.createElement

    /* ============================================================
       内嵌打字机字体：与源动画逐字节一致（base64 由构建脚本从源文件注入）。
       ============================================================ */
    const FONT_FACE = '@font-face{font-family:"DSH Typewriter";src:url(data:font/ttf;base64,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);font-weight:400;font-style:normal;font-display:block}'

    /* ============================================================
       虎鲸轮廓（ORCA）/ 圆环采样（CIRCLE）/ 镂空（HOLES）三组坐标。
       由构建脚本从源文件原样注入，不手抄，保证与源动画逐字节一致。
       ============================================================ */
    var ORCA   = [[0.5316,-1.0000],[0.5570,-0.9917],[0.5684,-0.9672],[0.5784,-0.9424],[0.5859,-0.9174],[0.5947,-0.8920],[0.6107,-0.8693],[0.6296,-0.8485],[0.6511,-0.8318],[0.6746,-0.8169],[0.7002,-0.8052],[0.7257,-0.7935],[0.7507,-0.7809],[0.7736,-0.7653],[0.7945,-0.7480],[0.8118,-0.7270],[0.8272,-0.7044],[0.8415,-0.6805],[0.8499,-0.6544],[0.8559,-0.6287],[0.8758,-0.6389],[0.8972,-0.6556],[0.9192,-0.6730],[0.9443,-0.6855],[0.9694,-0.6981],[0.9961,-0.7061],[1.0211,-0.7143],[1.0477,-0.7179],[1.0758,-0.7179],[1.1039,-0.7179],[1.1320,-0.7179],[1.1572,-0.7250],[1.1830,-0.7324],[1.2072,-0.7457],[1.2302,-0.7617],[1.2506,-0.7811],[1.2709,-0.8005],[1.2912,-0.8199],[1.3138,-0.8336],[1.3404,-0.8271],[1.3562,-0.8046],[1.3599,-0.7780],[1.3556,-0.7514],[1.3537,-0.7233],[1.3490,-0.6968],[1.3449,-0.6704],[1.3384,-0.6438],[1.3287,-0.6180],[1.3210,-0.5910],[1.3090,-0.5656],[1.2965,-0.5405],[1.2818,-0.5169],[1.2674,-0.4928],[1.2508,-0.4714],[1.2309,-0.4515],[1.2110,-0.4317],[1.1901,-0.4143],[1.1684,-0.3980],[1.1458,-0.3813],[1.1220,-0.3675],[1.0968,-0.3549],[1.0704,-0.3461],[1.0447,-0.3363],[1.0184,-0.3289],[0.9920,-0.3237],[0.9654,-0.3182],[0.9389,-0.3128],[0.9222,-0.2951],[0.9222,-0.2699],[0.9222,-0.2418],[0.9222,-0.2137],[0.9186,-0.1871],[0.9150,-0.1605],[0.9114,-0.1339],[0.9078,-0.1073],[0.9002,-0.0822],[0.8971,-0.0543],[0.8897,-0.0292],[0.8825,-0.0041],[0.8764,0.0223],[0.8712,0.0498],[0.8608,0.0758],[0.8535,0.1019],[0.8459,0.1290],[0.8352,0.1545],[0.8246,0.1800],[0.8137,0.2051],[0.8030,0.2303],[0.7933,0.2560],[0.7807,0.2812],[0.7661,0.3047],[0.7519,0.3284],[0.7390,0.3525],[0.7234,0.3755],[0.7089,0.3996],[0.6923,0.4218],[0.6742,0.4430],[0.6576,0.4654],[0.6409,0.4869],[0.6222,0.5079],[0.6036,0.5289],[0.5849,0.5499],[0.5662,0.5709],[0.5476,0.5919],[0.5427,0.6118],[0.5663,0.6267],[0.5921,0.6353],[0.6176,0.6440],[0.6434,0.6528],[0.6685,0.6637],[0.6936,0.6745],[0.7181,0.6880],[0.7439,0.6975],[0.7691,0.7100],[0.7895,0.7273],[0.7957,0.7539],[0.7875,0.7804],[0.7698,0.8017],[0.7454,0.8154],[0.7191,0.8198],[0.6938,0.8264],[0.6672,0.8300],[0.6406,0.8336],[0.6125,0.8336],[0.5844,0.8336],[0.5563,0.8336],[0.5282,0.8336],[0.5016,0.8288],[0.4735,0.8271],[0.4470,0.8228],[0.4205,0.8173],[0.3938,0.8099],[0.3675,0.8022],[0.3416,0.7920],[0.3176,0.8019],[0.2954,0.8191],[0.2731,0.8363],[0.2503,0.8517],[0.2275,0.8675],[0.2033,0.8804],[0.1795,0.8942],[0.1562,0.9093],[0.1307,0.9204],[0.1056,0.9313],[0.0800,0.9419],[0.0543,0.9494],[0.0284,0.9602],[0.0021,0.9675],[-0.0237,0.9731],[-0.0497,0.9783],[-0.0763,0.9819],[-0.1024,0.9867],[-0.1295,0.9892],[-0.1561,0.9928],[-0.1827,0.9964],[-0.2108,0.9964],[-0.2374,1.0000],[-0.2655,1.0000],[-0.2936,1.0000],[-0.3217,1.0000],[-0.3498,1.0000],[-0.3774,0.9988],[-0.4045,0.9964],[-0.4311,0.9928],[-0.4577,0.9892],[-0.4843,0.9855],[-0.5096,0.9787],[-0.5360,0.9747],[-0.5616,0.9669],[-0.5882,0.9598],[-0.6149,0.9529],[-0.6404,0.9432],[-0.6665,0.9342],[-0.6916,0.9236],[-0.7168,0.9111],[-0.7419,0.8985],[-0.7670,0.8859],[-0.7922,0.8734],[-0.8167,0.8597],[-0.8404,0.8446],[-0.8641,0.8295],[-0.8875,0.8141],[-0.9095,0.7968],[-0.9324,0.7808],[-0.9534,0.7621],[-0.9746,0.7451],[-0.9958,0.7280],[-1.0161,0.7085],[-1.0364,0.6891],[-1.0566,0.6696],[-1.0743,0.6490],[-1.0935,0.6285],[-1.1126,0.6079],[-1.1301,0.5861],[-1.1470,0.5638],[-1.1644,0.5419],[-1.1796,0.5184],[-1.1944,0.4953],[-1.2098,0.4719],[-1.2224,0.4468],[-1.2376,0.4236],[-1.2501,0.3984],[-1.2627,0.3733],[-1.2727,0.3478],[-1.2828,0.3223],[-1.2930,0.2964],[-1.3030,0.2707],[-1.3092,0.2443],[-1.3168,0.2180],[-1.3251,0.1921],[-1.3309,0.1664],[-1.3367,0.1407],[-1.3418,0.1147],[-1.3454,0.0881],[-1.3490,0.0615],[-1.3526,0.0349],[-1.3562,0.0083],[-1.3562,-0.0198],[-1.3562,-0.0479],[-1.3599,-0.0745],[-1.3562,-0.1011],[-1.3562,-0.1292],[-1.3562,-0.1573],[-1.3511,-0.1838],[-1.3492,-0.2119],[-1.3434,-0.2384],[-1.3382,-0.2649],[-1.3312,-0.2912],[-1.3237,-0.3175],[-1.3155,-0.3434],[-1.3078,-0.3704],[-1.2965,-0.3961],[-1.2872,-0.4220],[-1.2746,-0.4471],[-1.2621,-0.4723],[-1.2470,-0.4955],[-1.2331,-0.5193],[-1.2183,-0.5433],[-1.2034,-0.5671],[-1.1854,-0.5887],[-1.1682,-0.6105],[-1.1501,-0.6311],[-1.1328,-0.6521],[-1.1129,-0.6719],[-1.0930,-0.6918],[-1.0721,-0.7091],[-1.0505,-0.7257],[-1.0283,-0.7416],[-1.0061,-0.7586],[-0.9828,-0.7736],[-0.9574,-0.7855],[-0.9330,-0.7975],[-0.9085,-0.8112],[-0.8835,-0.8221],[-0.8578,-0.8300],[-0.8319,-0.8408],[-0.8055,-0.8482],[-0.7776,-0.8517],[-0.7525,-0.8590],[-0.7259,-0.8626],[-0.6993,-0.8662],[-0.6727,-0.8698],[-0.6461,-0.8734],[-0.6180,-0.8734],[-0.5899,-0.8734],[-0.5633,-0.8770],[-0.5367,-0.8734],[-0.5086,-0.8734],[-0.4805,-0.8734],[-0.4539,-0.8698],[-0.4273,-0.8657],[-0.3993,-0.8635],[-0.3727,-0.8590],[-0.3486,-0.8612],[-0.3228,-0.8687],[-0.2967,-0.8781],[-0.2706,-0.8871],[-0.2444,-0.8964],[-0.2188,-0.9060],[-0.1933,-0.9151],[-0.1667,-0.9221],[-0.1413,-0.9310],[-0.1151,-0.9355],[-0.0898,-0.9427],[-0.0617,-0.9449],[-0.0352,-0.9494],[-0.0071,-0.9494],[0.0210,-0.9494],[0.0475,-0.9443],[0.0744,-0.9375],[0.0940,-0.9192],[0.0759,-0.9013],[0.0527,-0.8863],[0.0318,-0.8690],[0.0136,-0.8479],[-0.0009,-0.8238],[-0.0072,-0.7979],[-0.0072,-0.7698],[0.0015,-0.7438],[0.0141,-0.7186],[0.0337,-0.6986],[0.0555,-0.6811],[0.0791,-0.6659],[0.1027,-0.6506],[0.1246,-0.6330],[0.1463,-0.6151],[0.1684,-0.5986],[0.1888,-0.5798],[0.2097,-0.5625],[0.2296,-0.5426],[0.2494,-0.5227],[0.2693,-0.5028],[0.2892,-0.4830],[0.3091,-0.4631],[0.3289,-0.4432],[0.3488,-0.4234],[0.3687,-0.4035],[0.3885,-0.3836],[0.4084,-0.3637],[0.4283,-0.3439],[0.4492,-0.3266],[0.4701,-0.3093],[0.4924,-0.2927],[0.5152,-0.2773],[0.5385,-0.2618],[0.5623,-0.2472],[0.5878,-0.2353],[0.6139,-0.2260],[0.6376,-0.2283],[0.6497,-0.2524],[0.6582,-0.2779],[0.6655,-0.3030],[0.6755,-0.3290],[0.6796,-0.3566],[0.6615,-0.3779],[0.6393,-0.3926],[0.6178,-0.4105],[0.5971,-0.4282],[0.5772,-0.4481],[0.5573,-0.4680],[0.5425,-0.4899],[0.5260,-0.5127],[0.5105,-0.5360],[0.4979,-0.5611],[0.4878,-0.5866],[0.4799,-0.6120],[0.4697,-0.6381],[0.4649,-0.6653],[0.4593,-0.6911],[0.4557,-0.7177],[0.4557,-0.7458],[0.4557,-0.7739],[0.4557,-0.8020],[0.4595,-0.8286],[0.4621,-0.8566],[0.4683,-0.8824],[0.4756,-0.9080],[0.4856,-0.9341],[0.4975,-0.9596],[0.5110,-0.9841]];
    var CIRCLE = [[0.6691,-0.7431],[0.6820,-0.7314],[0.6947,-0.7193],[0.7071,-0.7071],[0.7193,-0.6947],[0.7314,-0.6820],[0.7431,-0.6691],[0.7547,-0.6561],[0.7660,-0.6428],[0.7771,-0.6293],[0.7880,-0.6157],[0.7986,-0.6018],[0.8090,-0.5878],[0.8192,-0.5736],[0.8290,-0.5592],[0.8387,-0.5446],[0.8480,-0.5299],[0.8572,-0.5150],[0.8660,-0.5000],[0.8746,-0.4848],[0.8829,-0.4695],[0.8910,-0.4540],[0.8988,-0.4384],[0.9063,-0.4226],[0.9135,-0.4067],[0.9205,-0.3907],[0.9272,-0.3746],[0.9336,-0.3584],[0.9397,-0.3420],[0.9455,-0.3256],[0.9511,-0.3090],[0.9563,-0.2924],[0.9613,-0.2756],[0.9659,-0.2588],[0.9703,-0.2419],[0.9744,-0.2250],[0.9781,-0.2079],[0.9816,-0.1908],[0.9848,-0.1736],[0.9877,-0.1564],[0.9903,-0.1392],[0.9925,-0.1219],[0.9945,-0.1045],[0.9962,-0.0872],[0.9976,-0.0698],[0.9986,-0.0523],[0.9994,-0.0349],[0.9998,-0.0175],[1.0000,-0.0000],[0.9998,0.0175],[0.9994,0.0349],[0.9986,0.0523],[0.9976,0.0698],[0.9962,0.0872],[0.9945,0.1045],[0.9925,0.1219],[0.9903,0.1392],[0.9877,0.1564],[0.9848,0.1736],[0.9816,0.1908],[0.9781,0.2079],[0.9744,0.2250],[0.9703,0.2419],[0.9659,0.2588],[0.9613,0.2756],[0.9563,0.2924],[0.9511,0.3090],[0.9455,0.3256],[0.9397,0.3420],[0.9336,0.3584],[0.9272,0.3746],[0.9205,0.3907],[0.9135,0.4067],[0.9063,0.4226],[0.8988,0.4384],[0.8910,0.4540],[0.8829,0.4695],[0.8746,0.4848],[0.8660,0.5000],[0.8572,0.5150],[0.8480,0.5299],[0.8387,0.5446],[0.8290,0.5592],[0.8192,0.5736],[0.8090,0.5878],[0.7986,0.6018],[0.7880,0.6157],[0.7771,0.6293],[0.7660,0.6428],[0.7547,0.6561],[0.7431,0.6691],[0.7314,0.6820],[0.7193,0.6947],[0.7071,0.7071],[0.6947,0.7193],[0.6820,0.7314],[0.6691,0.7431],[0.6561,0.7547],[0.6428,0.7660],[0.6293,0.7771],[0.6157,0.7880],[0.6018,0.7986],[0.5878,0.8090],[0.5736,0.8192],[0.5592,0.8290],[0.5446,0.8387],[0.5299,0.8480],[0.5150,0.8572],[0.5000,0.8660],[0.4848,0.8746],[0.4695,0.8829],[0.4540,0.8910],[0.4384,0.8988],[0.4226,0.9063],[0.4067,0.9135],[0.3907,0.9205],[0.3746,0.9272],[0.3584,0.9336],[0.3420,0.9397],[0.3256,0.9455],[0.3090,0.9511],[0.2924,0.9563],[0.2756,0.9613],[0.2588,0.9659],[0.2419,0.9703],[0.2250,0.9744],[0.2079,0.9781],[0.1908,0.9816],[0.1736,0.9848],[0.1564,0.9877],[0.1392,0.9903],[0.1219,0.9925],[0.1045,0.9945],[0.0872,0.9962],[0.0698,0.9976],[0.0523,0.9986],[0.0349,0.9994],[0.0175,0.9998],[0.0000,1.0000],[-0.0175,0.9998],[-0.0349,0.9994],[-0.0523,0.9986],[-0.0698,0.9976],[-0.0872,0.9962],[-0.1045,0.9945],[-0.1219,0.9925],[-0.1392,0.9903],[-0.1564,0.9877],[-0.1736,0.9848],[-0.1908,0.9816],[-0.2079,0.9781],[-0.2250,0.9744],[-0.2419,0.9703],[-0.2588,0.9659],[-0.2756,0.9613],[-0.2924,0.9563],[-0.3090,0.9511],[-0.3256,0.9455],[-0.3420,0.9397],[-0.3584,0.9336],[-0.3746,0.9272],[-0.3907,0.9205],[-0.4067,0.9135],[-0.4226,0.9063],[-0.4384,0.8988],[-0.4540,0.8910],[-0.4695,0.8829],[-0.4848,0.8746],[-0.5000,0.8660],[-0.5150,0.8572],[-0.5299,0.8480],[-0.5446,0.8387],[-0.5592,0.8290],[-0.5736,0.8192],[-0.5878,0.8090],[-0.6018,0.7986],[-0.6157,0.7880],[-0.6293,0.7771],[-0.6428,0.7660],[-0.6561,0.7547],[-0.6691,0.7431],[-0.6820,0.7314],[-0.6947,0.7193],[-0.7071,0.7071],[-0.7193,0.6947],[-0.7314,0.6820],[-0.7431,0.6691],[-0.7547,0.6561],[-0.7660,0.6428],[-0.7771,0.6293],[-0.7880,0.6157],[-0.7986,0.6018],[-0.8090,0.5878],[-0.8192,0.5736],[-0.8290,0.5592],[-0.8387,0.5446],[-0.8480,0.5299],[-0.8572,0.5150],[-0.8660,0.5000],[-0.8746,0.4848],[-0.8829,0.4695],[-0.8910,0.4540],[-0.8988,0.4384],[-0.9063,0.4226],[-0.9135,0.4067],[-0.9205,0.3907],[-0.9272,0.3746],[-0.9336,0.3584],[-0.9397,0.3420],[-0.9455,0.3256],[-0.9511,0.3090],[-0.9563,0.2924],[-0.9613,0.2756],[-0.9659,0.2588],[-0.9703,0.2419],[-0.9744,0.2250],[-0.9781,0.2079],[-0.9816,0.1908],[-0.9848,0.1736],[-0.9877,0.1564],[-0.9903,0.1392],[-0.9925,0.1219],[-0.9945,0.1045],[-0.9962,0.0872],[-0.9976,0.0698],[-0.9986,0.0523],[-0.9994,0.0349],[-0.9998,0.0175],[-1.0000,0.0000],[-0.9998,-0.0175],[-0.9994,-0.0349],[-0.9986,-0.0523],[-0.9976,-0.0698],[-0.9962,-0.0872],[-0.9945,-0.1045],[-0.9925,-0.1219],[-0.9903,-0.1392],[-0.9877,-0.1564],[-0.9848,-0.1736],[-0.9816,-0.1908],[-0.9781,-0.2079],[-0.9744,-0.2250],[-0.9703,-0.2419],[-0.9659,-0.2588],[-0.9613,-0.2756],[-0.9563,-0.2924],[-0.9511,-0.3090],[-0.9455,-0.3256],[-0.9397,-0.3420],[-0.9336,-0.3584],[-0.9272,-0.3746],[-0.9205,-0.3907],[-0.9135,-0.4067],[-0.9063,-0.4226],[-0.8988,-0.4384],[-0.8910,-0.4540],[-0.8829,-0.4695],[-0.8746,-0.4848],[-0.8660,-0.5000],[-0.8572,-0.5150],[-0.8480,-0.5299],[-0.8387,-0.5446],[-0.8290,-0.5592],[-0.8192,-0.5736],[-0.8090,-0.5878],[-0.7986,-0.6018],[-0.7880,-0.6157],[-0.7771,-0.6293],[-0.7660,-0.6428],[-0.7547,-0.6561],[-0.7431,-0.6691],[-0.7314,-0.6820],[-0.7193,-0.6947],[-0.7071,-0.7071],[-0.6947,-0.7193],[-0.6820,-0.7314],[-0.6691,-0.7431],[-0.6561,-0.7547],[-0.6428,-0.7660],[-0.6293,-0.7771],[-0.6157,-0.7880],[-0.6018,-0.7986],[-0.5878,-0.8090],[-0.5736,-0.8192],[-0.5592,-0.8290],[-0.5446,-0.8387],[-0.5299,-0.8480],[-0.5150,-0.8572],[-0.5000,-0.8660],[-0.4848,-0.8746],[-0.4695,-0.8829],[-0.4540,-0.8910],[-0.4384,-0.8988],[-0.4226,-0.9063],[-0.4067,-0.9135],[-0.3907,-0.9205],[-0.3746,-0.9272],[-0.3584,-0.9336],[-0.3420,-0.9397],[-0.3256,-0.9455],[-0.3090,-0.9511],[-0.2924,-0.9563],[-0.2756,-0.9613],[-0.2588,-0.9659],[-0.2419,-0.9703],[-0.2250,-0.9744],[-0.2079,-0.9781],[-0.1908,-0.9816],[-0.1736,-0.9848],[-0.1564,-0.9877],[-0.1392,-0.9903],[-0.1219,-0.9925],[-0.1045,-0.9945],[-0.0872,-0.9962],[-0.0698,-0.9976],[-0.0523,-0.9986],[-0.0349,-0.9994],[-0.0175,-0.9998],[-0.0000,-1.0000],[0.0175,-0.9998],[0.0349,-0.9994],[0.0523,-0.9986],[0.0698,-0.9976],[0.0872,-0.9962],[0.1045,-0.9945],[0.1219,-0.9925],[0.1392,-0.9903],[0.1564,-0.9877],[0.1736,-0.9848],[0.1908,-0.9816],[0.2079,-0.9781],[0.2250,-0.9744],[0.2419,-0.9703],[0.2588,-0.9659],[0.2756,-0.9613],[0.2924,-0.9563],[0.3090,-0.9511],[0.3256,-0.9455],[0.3420,-0.9397],[0.3584,-0.9336],[0.3746,-0.9272],[0.3907,-0.9205],[0.4067,-0.9135],[0.4226,-0.9063],[0.4384,-0.8988],[0.4540,-0.8910],[0.4695,-0.8829],[0.4848,-0.8746],[0.5000,-0.8660],[0.5150,-0.8572],[0.5299,-0.8480],[0.5446,-0.8387],[0.5592,-0.8290],[0.5736,-0.8192],[0.5878,-0.8090],[0.6018,-0.7986],[0.6157,-0.7880],[0.6293,-0.7771],[0.6428,-0.7660],[0.6561,-0.7547]];
    var HOLES  = [[[0.1338,-0.0163],[0.1374,-0.0199],[0.1374,-0.0416],[0.1193,-0.0633],[0.1121,-0.0633],[0.1085,-0.0669],[0.0940,-0.0669],[0.0904,-0.0633],[0.0832,-0.0633],[0.0687,-0.0488],[0.0687,-0.0452],[0.0651,-0.0416],[0.0651,-0.0199],[0.0868,0.0054],[0.1121,0.0054],[0.1193,0.0018],[0.1338,-0.0127]],[[0.4485,0.1248],[0.4521,0.1212],[0.4521,0.1067],[0.4485,0.1031],[0.4448,0.0850],[0.4195,0.0344],[0.4123,0.0271],[0.4087,0.0163],[0.4014,0.0090],[0.3725,-0.0380],[0.3617,-0.0488],[0.3508,-0.0669],[0.3327,-0.0850],[0.3327,-0.0886],[0.2785,-0.1429],[0.2749,-0.1429],[0.2568,-0.1609],[0.2532,-0.1609],[0.2315,-0.1790],[0.2025,-0.1935],[0.1953,-0.1935],[0.1808,-0.2007],[0.1700,-0.2007],[0.1664,-0.2043],[0.1483,-0.2043],[0.1447,-0.2080],[0.1193,-0.2080],[0.1157,-0.2043],[0.1013,-0.2043],[0.0759,-0.1935],[0.0542,-0.1718],[0.0506,-0.1646],[0.0506,-0.1573],[0.0470,-0.1537],[0.0506,-0.1392],[0.0651,-0.1248],[0.0796,-0.1175],[0.0904,-0.1175],[0.0940,-0.1139],[0.1302,-0.1139],[0.1338,-0.1103],[0.1447,-0.1103],[0.1664,-0.0995],[0.1917,-0.0741],[0.2025,-0.0488],[0.2025,-0.0235],[0.1989,-0.0199],[0.1989,-0.0018],[0.1953,0.0018],[0.1953,0.0524],[0.1989,0.0561],[0.2025,0.0778],[0.2206,0.1067],[0.2712,0.1501],[0.3002,0.1646],[0.3110,0.1646],[0.3146,0.1682],[0.3291,0.1682],[0.3327,0.1718],[0.3617,0.1718],[0.3653,0.1682],[0.3797,0.1682],[0.3834,0.1646],[0.3906,0.1646],[0.3942,0.1609],[0.4014,0.1609],[0.4268,0.1501],[0.4448,0.1356]],[[-0.4557,0.4575],[-0.4304,0.4575],[-0.4268,0.4611],[-0.4159,0.4611],[-0.4123,0.4647],[-0.3942,0.4684],[-0.3110,0.5118],[-0.2929,0.5262],[-0.2821,0.5298],[-0.2749,0.5371],[-0.2278,0.5660],[-0.1917,0.5949],[-0.1772,0.6022],[-0.1664,0.6130],[-0.1627,0.6130],[-0.1519,0.6239],[-0.1483,0.6239],[-0.1374,0.6347],[-0.1338,0.6347],[-0.1230,0.6456],[-0.1193,0.6456],[-0.1085,0.6564],[-0.0904,0.6673],[-0.0759,0.6817],[-0.0579,0.6926],[-0.0434,0.7071],[0.0181,0.7432],[0.0253,0.7432],[0.0362,0.7505],[0.0434,0.7505],[0.0579,0.7577],[0.0687,0.7577],[0.0832,0.7649],[0.1193,0.7685],[0.1230,0.7722],[0.1447,0.7722],[0.1483,0.7758],[0.2134,0.7758],[0.2206,0.7794],[0.2242,0.7758],[0.2821,0.7758],[0.2857,0.7722],[0.2966,0.7722],[0.3002,0.7685],[0.2857,0.7613],[0.2495,0.7324],[0.2459,0.7324],[0.1844,0.6781],[0.1808,0.6781],[0.0796,0.5769],[0.0796,0.5732],[0.0398,0.5298],[0.0398,0.5262],[0.0253,0.5118],[0.0145,0.4937],[-0.0217,0.4503],[-0.0217,0.4467],[-0.0398,0.4250],[-0.0542,0.3996],[-0.0651,0.3888],[-0.1374,0.2767],[-0.1483,0.2658],[-0.1700,0.2297],[-0.1808,0.2188],[-0.1881,0.2043],[-0.1989,0.1935],[-0.1989,0.1899],[-0.2098,0.1790],[-0.2098,0.1754],[-0.2206,0.1646],[-0.2315,0.1465],[-0.2459,0.1320],[-0.2459,0.1284],[-0.2604,0.1139],[-0.2604,0.1103],[-0.2821,0.0886],[-0.2821,0.0850],[-0.3797,-0.0127],[-0.3834,-0.0127],[-0.4304,-0.0561],[-0.4340,-0.0561],[-0.4738,-0.0886],[-0.4882,-0.0958],[-0.4991,-0.1067],[-0.5027,-0.1067],[-0.5316,-0.1284],[-0.5425,-0.1320],[-0.5678,-0.1501],[-0.5931,-0.1609],[-0.6004,-0.1682],[-0.6582,-0.1971],[-0.6655,-0.1971],[-0.6835,-0.2080],[-0.6908,-0.2080],[-0.7125,-0.2188],[-0.7269,-0.2224],[-0.7378,-0.2297],[-0.7884,-0.2441],[-0.7920,-0.2477],[-0.8029,-0.2477],[-0.8174,-0.2550],[-0.8282,-0.2550],[-0.8318,-0.2586],[-0.8427,-0.2586],[-0.8463,-0.2622],[-0.8571,-0.2622],[-0.8608,-0.2658],[-0.8752,-0.2658],[-0.8788,-0.2694],[-0.9078,-0.2731],[-0.9114,-0.2767],[-0.9295,-0.2767],[-0.9331,-0.2803],[-0.9873,-0.2839],[-0.9910,-0.2875],[-1.0597,-0.2875],[-1.0633,-0.2839],[-1.0922,-0.2839],[-1.0958,-0.2803],[-1.1356,-0.2767],[-1.1609,-0.2658],[-1.1754,-0.2514],[-1.1790,-0.2369],[-1.1826,-0.2333],[-1.1826,-0.1899],[-1.1790,-0.1863],[-1.1754,-0.1139],[-1.1718,-0.1103],[-1.1682,-0.0669],[-1.1646,-0.0633],[-1.1646,-0.0488],[-1.1609,-0.0452],[-1.1609,-0.0307],[-1.1573,-0.0271],[-1.1573,-0.0127],[-1.1537,-0.0090],[-1.1465,0.0307],[-1.1429,0.0344],[-1.1392,0.0561],[-1.1356,0.0597],[-1.1356,0.0669],[-1.1320,0.0705],[-1.1320,0.0778],[-1.1284,0.0814],[-1.1139,0.1320],[-1.1067,0.1429],[-1.1031,0.1609],[-1.0922,0.1790],[-1.0922,0.1863],[-1.0814,0.2043],[-1.0814,0.2116],[-1.0163,0.3345],[-1.0090,0.3418],[-0.9982,0.3635],[-0.9873,0.3743],[-0.9729,0.3996],[-0.9331,0.4467],[-0.9331,0.4503],[-0.9078,0.4756],[-0.9078,0.4792],[-0.8427,0.5443],[-0.8391,0.5443],[-0.8137,0.5696],[-0.8101,0.5696],[-0.7776,0.5986],[-0.7740,0.5986],[-0.7486,0.6203],[-0.7450,0.6203],[-0.6835,0.6637],[-0.6727,0.6673],[-0.6655,0.6745],[-0.6438,0.6854],[-0.6365,0.6854],[-0.6257,0.6926],[-0.6184,0.6926],[-0.5931,0.7034],[-0.5642,0.7071],[-0.5606,0.7107],[-0.5389,0.7107],[-0.5353,0.7143],[-0.4955,0.7143],[-0.4919,0.7107],[-0.4738,0.7107],[-0.4702,0.7071],[-0.4629,0.7071],[-0.4412,0.6962],[-0.4231,0.6781],[-0.4195,0.6637],[-0.4159,0.6600],[-0.4195,0.6564],[-0.4195,0.6420],[-0.4268,0.6275],[-0.4340,0.6203],[-0.4376,0.6094],[-0.4448,0.6022],[-0.4665,0.5588],[-0.4665,0.5515],[-0.4738,0.5371],[-0.4738,0.5262],[-0.4774,0.5226],[-0.4774,0.4792],[-0.4738,0.4720]]];
    var N      = 360;

    /* 打字机文字与字号（源值） */
    var TEXT = 'DEEPSEEK HARNESS'
    var FONT_PX = 42
    var FONT_PRELOAD_MS = 3000

    /* ============================================================
       主题配色（两档，写死）：
         深色：黑底白字，虎鲸/圆环/竖线接近白；
         浅色：白底黑字，虎鲸/圆环/竖线转黑，蓝球保留品牌蓝，灰投影球调浅。
       ============================================================ */
    var PALETTES = {
      dark:  { bg: '#000000', ink: '#F2F2F2', blue: '#4D6BFE', blueHi: '#6E8BFF', blueLo: '#2B45C8', shadow: '#2D3A52' },
      light: { bg: '#FFFFFF', ink: '#111111', blue: '#4D6BFE', blueHi: '#6E8BFF', blueLo: '#2B45C8', shadow: '#C9CFDA' },
    }

    /**
     * 主题 → 配色。只返回深/浅两档：followTheme=false 或色值为空/未知时落回深色。
     * @param {string | undefined} colorScheme - theme 服务的 active.colorScheme。
     * @param {boolean} followTheme - 配置项；false 表示强制深色。
     */
    function resolvePalette(colorScheme, followTheme) {
      if (followTheme === false) return Object.assign({}, PALETTES.dark)
      return Object.assign({}, colorScheme === 'light' ? PALETTES.light : PALETTES.dark)
    }

    /* ============================================================
       光栅能力探测：Canvas 2D 在 GPU 可用时由 Skia 走 GPU 后端，
       插件不需要手动开启；这里只判断当前环境是不是软件光栅。
       探测失败或 renderer 被 mask（拿不到可信结果）时按软件处理，
       宁降质不卡顿；结果缓存在模块级，多次挂载只探测一次。
       ============================================================ */
    var SOFTWARE_RENDERER = /swiftshader|llvmpipe|softpipe|software|microsoft basic render|basic render driver/i
    var GPU_PROBE = null

    /**
     * 探测一次 2D 画布的实际光栅路径。
     * @returns {{ software: boolean, reason: string, renderer: string }}
     */
    function detectGpu() {
      if (GPU_PROBE !== null) return GPU_PROBE
      var result = { software: true, reason: 'no-dom', renderer: '' }
      try {
        if (typeof document !== 'undefined' && typeof document.createElement === 'function') {
          var probe = document.createElement('canvas')
          probe.width = 1
          probe.height = 1
          var gl = null
          try { gl = probe.getContext('webgl2') } catch (error) { gl = null }
          if (gl === null || gl === undefined) {
            try { gl = probe.getContext('webgl') } catch (error) { gl = null }
          }
          if (gl === null || gl === undefined) {
            result.reason = 'no-webgl'
          } else {
            var name = ''
            try {
              var info = gl.getExtension('WEBGL_debug_renderer_info')
              if (info !== null && info !== undefined) {
                var unmasked = gl.getParameter(info.UNMASKED_RENDERER_WEBGL)
                if (typeof unmasked === 'string') name = unmasked
              }
              if (name === '') {
                var masked = gl.getParameter(gl.RENDERER)
                if (typeof masked === 'string') name = masked
              }
            } catch (error) { name = '' }
            var trimmed = name.trim()
            result.renderer = trimmed
            if (trimmed === '' || trimmed === 'WebKit WebGL') {
              result.reason = 'masked'
            } else if (SOFTWARE_RENDERER.test(trimmed)) {
              result.reason = 'software-renderer'
            } else {
              result.software = false
              result.reason = 'hardware'
            }
            try {
              var lose = gl.getExtension('WEBGL_lose_context')
              if (lose !== null && lose !== undefined) lose.loseContext()
            } catch (error) { /* 探测用的 context 释放失败不影响结果 */ }
          }
        }
      } catch (error) {
        result.reason = 'probe-failed'
      }
      GPU_PROBE = result
      return result
    }

    /* ============================================================
       DeepSeek Harness 启动动画
       设计语言：纯黑幕布 · 白色圆环 · 两根竖线 · 品牌蓝圆球乒乓弹跳
       ============================================================ */
    function createSplash(cv, C, quality) {
      var mode = quality !== null && quality !== undefined ? quality : detectGpu()
      var software = mode.software === true
      var ctx = cv.getContext('2d', software
        ? { alpha: false }
        : { alpha: false, desynchronized: true })
      if (ctx === null || ctx === undefined) ctx = cv.getContext('2d');
      var currentT = 0;

      /* ============================================================
         自适应缩放
         ------------------------------------------------------------
         逻辑舞台固定为 1920×1080（设计基准），但真正需要保证可见的只有
         「内容安全区」——所有元素（竖线引拍、蓝球与灰球、圆环、虎鲸、文字）
         都落在 SAFE 框内。缩放以 SAFE 框为准，使内容在任意窗口比例下
         始终完整可见且尽量大；同时归一化到「1920×1080 时 SC = 1」，
         保证 16:9 窗口下与设计稿完全一致。

         例：1920×1080 → SC=1；1280×720 → SC=0.667；
             1000×1000 → SC=0.589（比按 16:9 等比缩放的 0.521 更大，内容更饱满）
         ============================================================ */
      var SAFE = { w: 800, h: 580, cx: 960, cy: 540 };   /* 内容安全区（逻辑坐标），含余量 */
      var REF  = Math.min(1920 / SAFE.w, 1080 / SAFE.h);  /* 归一化基准 = 1.862 */
      var SC_MIN = 0.05, SC_MAX = 6;

      /* 画布只覆盖安全区，四周再留 60 逻辑像素余量。
         原来每帧清整屏：4K/DPR2 下是 830 万像素；内容实际只占中央这块，
         缩到安全区后视觉完全一致，填充面积降到约三分之一。 */
      var RENDER_PAD = 60;
      var RENDER_W = SAFE.w + RENDER_PAD * 2;
      var RENDER_H = SAFE.h + RENDER_PAD * 2;

      /* 目标帧间隔：软件光栅降到 30fps，硬件保持 60fps；高刷抽帧按同一基准 */
      var FRAME_MS = software ? 1000 / 30 : 1000 / 60;

      var SC = 1, OX = 0, OY = 0, CW = 0, CH = 0;

      function resize(){
        /* 画布尺寸按内容安全区算，不再铺满视口；屏幕比例只决定安全区的缩放。 */
        var host = cv.parentElement || document.body;
        var vw = (host !== null && host.clientWidth) || window.innerWidth || 1920;
        var vh = (host !== null && host.clientHeight) || window.innerHeight || 1080;
        var dpr  = Math.max(1, window.devicePixelRatio || 1);
        /* 软件光栅下把 DPR 压到 1：画布像素填充量约为原来的 1/4 */
        if (software) dpr = 1;

        /* 以安全区做 contain，并归一化到 1920×1080 → CSS 比例 = 1 */
        var raw = Math.min(vw / SAFE.w, vh / SAFE.h) / REF;
        SC = Math.max(SC_MIN, Math.min(SC_MAX, raw * dpr));
        var cssScale = SC / dpr;
        var cssW = Math.max(1, RENDER_W * cssScale);
        var cssH = Math.max(1, RENDER_H * cssScale);
        var w = Math.max(1, Math.round(cssW * dpr));
        var h = Math.max(1, Math.round(cssH * dpr));

        if (cv.style.width !== cssW + 'px') cv.style.width = cssW + 'px';
        if (cv.style.height !== cssH + 'px') cv.style.height = cssH + 'px';
        if (cv.width !== w || cv.height !== h){ cv.width = w; cv.height = h; }
        CW = w; CH = h;

        /* 让安全区中心对准画布中心（画布本身由 CSS 居中） */
        OX = w / 2 - SAFE.cx * SC;
        OY = h / 2 - SAFE.cy * SC;

        /* 无论是否在播放都立即重绘，避免 resize 后出现空白帧 */
        draw(currentT);
      }

      /* 监听尺寸变化：window resize + ResizeObserver（覆盖容器尺寸变化） */
      var disposers = [];
      function onViewportChange(){ resize(); }
      window.addEventListener('resize', onViewportChange);
      disposers.push(function(){ window.removeEventListener('resize', onViewportChange); });
      if (typeof ResizeObserver !== 'undefined'){
        try {
          var observer = new ResizeObserver(onViewportChange);
          observer.observe(cv);
          disposers.push(function(){ try { observer.disconnect(); } catch (e){} });
        } catch (e){}
      }
      /* 设备像素比变化（跨屏拖动 / 系统缩放）时重算 */
      var dprWatcher = null;
      if (window.matchMedia){
        var bindDpr = function(){
          try {
            var mq = window.matchMedia('(resolution: ' + window.devicePixelRatio + 'dppx)');
            var on = function(){ mq.removeEventListener ? mq.removeEventListener('change', on) : mq.removeListener(on); bindDpr(); resize(); };
            mq.addEventListener ? mq.addEventListener('change', on) : mq.addListener(on);
            dprWatcher = { mq: mq, on: on };
          } catch (e){}
        };
        bindDpr();
        disposers.push(function(){
          if (dprWatcher === null) return;
          try {
            var mq = dprWatcher.mq, on = dprWatcher.on;
            mq.removeEventListener ? mq.removeEventListener('change', on) : mq.removeListener(on);
          } catch (e){}
        });
      }

      /* ---------- 缓动 ---------- */
      function clamp01(x){ return x < 0 ? 0 : (x > 1 ? 1 : x); }
      function seg(t, a, b){ return clamp01((t - a) / (b - a)); }
      function lerp(a, b, t){ return a + (b - a) * t; }
      function easeOutCubic(x){ return 1 - Math.pow(1 - x, 3); }
      function easeInOutCubic(x){ return x < .5 ? 4*x*x*x : 1 - Math.pow(-2*x + 2, 3) / 2; }
      function easeOutBack(x, s){
        s = s === undefined ? 1.70158 : s;
        var y = x - 1;
        return 1 + (s + 1) * y*y*y + s * y*y;
      }
      function easeInOutSine(x){ return -(Math.cos(Math.PI * x) - 1) / 2; }

      /* ---------- 关键尺寸（@1080p 逻辑坐标） ----------
         虎鲸与文字按参考片图形体量等比缩小：参考片环外径 276px，
         虎鲸高度取同值 276px，缩放系数 0.642，字号同步 65 → 42px。 */
      var CX = 960, CY = 540;
      var RING_W       = 27;    /* 环线宽（沿用参考片实测） */
      var RING_R_END   = 70;    /* 弹跳期间环外半径收敛到 70 */
      var RING_R_START = 140;   /* 环初始外半径 */
      var BAR_W  = 30;          /* 竖线宽 */
      var BAR_H  = 170;         /* 竖线高 */
      var BALL_R = 30;          /* 蓝球半径 */
      var ORCA_SIZE = 276;      /* 虎鲸显示高度（= 参考片环外径 276px） */
      var ORCA_CY   = 507;      /* 虎鲸中心 y（使「虎鲸+文字」整体中心落在 540） */
      var TEXT_Y    = 699;      /* 文字中线 y */
      var CH_W  = FONT_PX * 0.6;           /* Lucida Sans Typewriter 等宽 0.6em */
      var TRACK = 6.5;                     /* 额外字距（10px × 0.642） */
      var TEXT_TOTAL_W = TEXT.length * CH_W + (TEXT.length - 1) * TRACK;
      var TEXT_X0 = CX - TEXT_TOTAL_W / 2;

      /* ============================================================
         时间轴（秒）—— 弹跳段整体提速，强化速度感与灵动感
         ============================================================ */
      var T = {
        ringIn:  [0.12, 0.70],   /* 圆环由暗渐亮浮现 */
        barsIn:  [0.42, 0.82],   /* 两根竖线入场 */
        bounce:  [0.85, 2.18],   /* 蓝球乒乓弹跳（4 次，整体提速约 1.8 倍） */
        gap:     [1.94, 2.26],   /* 缺口张开 + 圆环匀速旋转（接球前不减速） */
        hitEnd:  2.26,            /* 球接触环边缘：缺口恰好转到正对来球 */
        shoot:   [2.18, 2.44],   /* 蓝球穿缺口打进环心 */
        gapClose:[2.26, 2.62],   /* 球入环后：缺口快速闭合，旋转同步减速至停止 */
        merge:   [2.46, 2.72],   /* 环与球连成一个实心整体 */
        morph:   [2.72, 3.66],   /* 整体变形为虎鲸（紧接合并，无停顿） */
        type:    [3.62, 4.66],   /* 打字机逐字敲出 */
        hold:    [4.66, 7.00]    /* 定格 */
      };
      var DURATION = 7.0;
      /* 打字光标在 T.type[1] + 0.30s 熄灭；之后到 7s 画面完全静止 */
      var QUIET_T = T.type[1] + 0.34;

      /* ============================================================
         蓝球弹跳：落点坐标沿用实测值，时间轴整体压缩
         ============================================================ */
      var BOUNCE = [
        [0.85, 1085, 541],   /* 起点：环右侧外部 */
        [1.18,  681, 376],   /* 触左竖线内侧（左上） */
        [1.52, 1239, 727],   /* 触右竖线内侧（右下） */
        [1.70,  681, 542],   /* 触左竖线内侧（左） */
        [2.18, 1239, 543]    /* 触右竖线内侧（右） */
      ];
      var BAR_L_X = 636;     /* 左竖线 x */
      var BAR_R_X = 1284;    /* 右竖线 x */

      /* 灰球（投影）：滞后蓝球的距离（px）与等效时间差 */
      var SHADOW_LAG  = 0.085;
      var SHADOW_DIST = 150;

      /* ---------- 速度曲线 ----------
         参考片实测：出拍瞬间速度最大（2400~6000px/s），接近对侧时降到 100~600px/s，
         减速约 8~10 倍，且前段急降、后段趋缓（非线性）。
         用 u' = 1 - (1-u)^p 的反函数实现：p 越大，出拍越快、末段越慢。 */
      var SPEED_P = 1.7;

      function ballPos(t){
        if (t <= BOUNCE[0][0]) return { x: BOUNCE[0][1], y: BOUNCE[0][2] };
        for (var i = 0; i < BOUNCE.length - 1; i++){
          var a = BOUNCE[i], b = BOUNCE[i+1];
          if (t <= b[0]){
            var u = (t - a[0]) / (b[0] - a[0]);
            /* 出拍最快、末段趋缓：位置进度 = 1-(1-u)^p */
            var s = 1 - Math.pow(1 - u, SPEED_P);
            var x = lerp(a[1], b[1], s);
            var y = lerp(a[2], b[2], s);
            /* 轻微弧度：参考片实测轨迹贴近直线（法向偏移点积仅 -8~-11），
               主要变化沿飞行方向（加速提前），球会从环上掠过——这是原片设计 */
            var bulge = Math.sin(s * Math.PI) * ARC_AMP[i];
            var dx = b[1] - a[1], dy = b[2] - a[2];
            var dl = Math.hypot(dx, dy) || 1;
            x += (-dy / dl) * bulge;
            y += ( dx / dl) * bulge;
            return { x: x, y: y };
          }
        }
        var last = BOUNCE[BOUNCE.length - 1];
        return { x: last[1], y: last[2] };
      }
      /* 各段弧度幅度（px）：原片轨迹贴近直线，仅保留轻微弧度 */
      var ARC_AMP = [10, 14, 12, 10];

      /* ============================================================
         绘制
         ============================================================ */
      function draw(t){
        ctx.setTransform(1,0,0,1,0,0);
        ctx.fillStyle = C.bg;
        ctx.fillRect(0,0,cv.width,cv.height);
        ctx.setTransform(SC,0,0,SC,OX,OY);

        drawRing(t);
        drawBars(t);
        drawBall(t);
        drawDotAndOrca(t);
        drawText(t);
      }

      /* 缺口终态：中心对准球来的方向（canvas 0° = 右侧），宽度需覆盖球的角宽度 ±44° */
      var GAP_TO   = 0;      /* 缺口中心终值角度（度）：右侧，正对来球 */
      var GAP_FROM = 118;    /* 缺口起始角度（度）：左下方，逆时针转过来 */
      var GAP_W    = 0.52;   /* 缺口终值宽度（占圆周比例）→ 187°，覆盖 ±93°，远大于球的 ±44° */

      /* 接球前匀速旋转的角速度（度/秒）：从 GAP_FROM 转到 GAP_TO，用时 gap 时长 */
      var GAP_SPAN = GAP_TO - GAP_FROM;                     /* -118° */
      var GAP_T     = 2.26 - 1.94;                          /* 0.32s */
      var OMEGA     = GAP_SPAN / GAP_T;                     /* 匀速角速度 ≈ -368.75°/s */
      /* 减速段总转角：角速度从 OMEGA 线性减到 0，用时 gapClose 时长 → 转角 = OMEGA × 时长 / 2 */
      var DECEL_T   = 2.62 - 2.26;                          /* 0.36s */
      var DECEL_SPAN = OMEGA * DECEL_T / 2;                 /* ≈ -66.4° */

      /* ---------- 圆环 ----------
         环色由背景色混向 ink：深色主题下等价于原稿的 rgb(80) → rgb(242)，
         浅色主题下对称地由灰渐黑，保证白底上也可见。 */
      function drawRing(t){
        var p = seg(t, T.ringIn[0], T.ringIn[1]);
        if (p <= 0) return;
        /* 环与球连成整体后，圆环不再单独绘制（由 drawDotAndOrca 接手） */
        var mg = seg(t, T.merge[0], T.merge[1]);
        if (mg >= 1) return;

        var e = easeOutCubic(p);
        /* 半径：浮现时从 140 收缩，弹跳期间持续缓慢收缩到 70 */
        var shrink = easeInOutSine(seg(t, T.ringIn[0], T.bounce[1]));
        var rOuter = lerp(RING_R_START, RING_R_END, shrink);
        var r = rOuter - RING_W / 2;

        var ringColor = mixHex(C.bg, C.ink, 0.33 + 0.67 * e);
        /* 合并阶段：球长大并吞没圆环，环同步淡出，交接给实心整体 */
        var alpha = (0.30 + 0.70 * e) * (1 - easeInOutCubic(mg));

        /* ---------- 缺口与旋转 ----------
           接球前（gap 段）：缺口张开，圆环「匀速」旋转，不减速——
             恰好在球接触环边缘时转到正对来球的角度。
           接球后（gapClose 段）：球已飞入，圆环才开始减速，
             同时缺口快速闭合；缺口闭合完成的瞬间角速度恰好降为 0。 */
        var gapLen = 0, rot = 0;
        if (t >= T.gap[0]){
          if (t <= T.hitEnd){
            /* 接球前：匀速旋转，缺口线性张开 */
            var u = (t - T.gap[0]) / GAP_T;
            rot = rad(GAP_FROM + OMEGA * (t - T.gap[0]));
            gapLen = lerp(0.01, GAP_W, u);
          } else {
            /* 接球后：角速度线性减到 0，缺口同步闭合 */
            var v = seg(t, T.hitEnd, T.gapClose[1]);
            rot = rad(GAP_TO + DECEL_SPAN * (2 * v - v * v));   /* 匀减速：转角 = v(2-v) × 总量 */
            gapLen = GAP_W * (1 - easeInOutCubic(v));
          }
        }

        ctx.save();
        ctx.lineCap = 'butt';
        ctx.strokeStyle = ringColor;
        ctx.globalAlpha = alpha;
        ctx.lineWidth = RING_W;
        ctx.beginPath();
        if (gapLen <= 0.001){
          ctx.arc(CX, CY, r, 0, Math.PI * 2);
        } else {
          var half = gapLen * Math.PI;
          ctx.arc(CX, CY, r, rot + half, rot + Math.PI * 2 - half);
        }
        ctx.stroke();
        ctx.restore();
      }
      function rad(d){ return d * Math.PI / 180; }

      /* ---------- 两根竖线（左右各一根） ----------
         像乒乓球拍：引拍（后退蓄力）→ 击球（瞬间前推 + 压扁变宽）→ 随挥（前推过头再回弹） */
      function drawBars(t){
        var inP = seg(t, T.barsIn[0], T.barsIn[1]);
        var outP = seg(t, T.shoot[0] + 0.05, T.shoot[1] + 0.12);
        if (inP <= 0 || outP >= 1) return;

        var a = easeOutCubic(inP) * (1 - easeInOutCubic(outP));

        /* 左竖线：在 t=1.18 与 t=1.70 两次击球 */
        var L = barState(t, [BOUNCE[1][0], BOUNCE[3][0]], -1, barLeftY(t));
        /* 右竖线：在 t=1.52 与 t=2.18 两次击球 */
        var R = barState(t, [BOUNCE[2][0], BOUNCE[4][0]],  1, barRightY(t));

        ctx.save();
        ctx.globalAlpha = a;
        ctx.fillStyle = C.ink;
        drawBar(L);
        drawBar(R);
        ctx.restore();
      }

      function drawBar(s){
        /* s.x 为竖线中心 x，s.w 为宽度（击球瞬间变宽），s.h 为高度 */
        roundRect(ctx, s.x - s.w/2, s.y - s.h/2, s.w, s.h, 3);
        ctx.fill();
      }

      /* 竖线状态：side=-1 左 / +1 右；hits = 该侧击球时刻数组 */
      var WINDUP = 46;      /* 引拍后退距离（px） */
      var FOLLOW = 34;      /* 随挥前推距离（px） */
      var SQUASH = 0.26;    /* 击球瞬间宽度增加比例 */
      var WINDUP_T = 0.16;  /* 引拍提前量（秒） */
      var FOLLOW_T = 0.13;  /* 随挥持续（秒） */

      function barState(t, hits, side, y){
        var x = side < 0 ? BAR_L_X : BAR_R_X;
        var w = BAR_W, h = BAR_H;

        for (var i = 0; i < hits.length; i++){
          var th = hits[i];
          if (t <= th){
            /* 引拍阶段：击球前 WINDUP_T 秒内后退 */
            var wu = seg(t, th - WINDUP_T, th);
            if (wu > 0){
              var e = easeOutCubic(wu);              /* 快速拉开后稳住 */
              x += side * WINDUP * e;                 /* 向外退（远离圆环） */
              /* 蓄力时略微拉长变细 */
              h *= 1 + 0.06 * e;
              w *= 1 - 0.10 * e;
            }
            break;
          } else if (t <= th + FOLLOW_T){
            /* 击球瞬间 → 随挥：从引拍位置猛推向前，冲过头再回弹 */
            var fo = (t - th) / FOLLOW_T;
            /* 位移：从 +WINDUP（后退）→ -FOLLOW（前推过头）→ 0（回位） */
            var d;
            if (fo < 0.35){
              d = lerp(WINDUP, -FOLLOW, easeOutCubic(fo / 0.35));
            } else {
              d = lerp(-FOLLOW, 0, easeInOutCubic((fo - 0.35) / 0.65));
            }
            x += side * d;
            /* 击球瞬间压扁变宽，随后恢复 */
            var sq = 1 - Math.min(1, fo / 0.45);
            w *= 1 + SQUASH * sq * sq;
            h *= 1 - 0.05 * sq * sq;
            break;
          }
        }
        return { x: x, y: y, w: w, h: h };
      }

      /* 左竖线 y：对齐蓝球在左侧的两次落点（376 → 542） */
      function barLeftY(t){
        var y = lerp(540, 376, easeInOutSine(seg(t, 0.70, 1.18)));
        return lerp(y, 542, easeInOutSine(seg(t, 1.40, 1.70)));
      }
      /* 右竖线 y：对齐蓝球在右侧的两次落点（727 → 543） */
      function barRightY(t){
        var y = lerp(540, 727, easeInOutSine(seg(t, 1.00, 1.52)));
        return lerp(y, 543, easeInOutSine(seg(t, 1.78, 2.18)));
      }

      /* ---------- 蓝球（乒乓弹跳 + 拖尾） ---------- */
      function drawBall(t){
        var inP = seg(t, T.bounce[0] - 0.22, T.bounce[0]);
        if (inP <= 0) return;
        /* 入环后由 merge 阶段接手（drawDotAndOrca） */
        if (t >= T.merge[0]) return;

        var pos = ballPos(t);

        /* 进环阶段：从最后落点穿过缺口飞到环心 */
        var sh = seg(t, T.shoot[0], T.shoot[1]);
        if (sh > 0){
          var last = BOUNCE[BOUNCE.length - 1];
          var e = easeOutCubic(sh);
          pos.x = lerp(last[1], CX, e);
          pos.y = lerp(last[2], CY, e);
        }

        var R = BALL_R * (0.35 + 0.65 * easeOutCubic(inP));

        /* 拖尾：沿「当前飞行方向」拉成胶囊形（参考片特征）。
           触竖线瞬间速度归零 → 球恢复正圆；飞行途中速度越快拉得越长 */
        var dir = flightDir(t);                       /* 当前飞行方向单位向量 */
        var spd = flightSpeed(t);                     /* 当前速度（px/s） */
        var tail = Math.min(1, spd / 3000);
        var ang  = Math.atan2(dir.y, dir.x);

        /* ---------- 灰球（投影）：滞后于蓝球，同向同速，形状更细更短 ---------- */
        var sp = shadowPos(t, pos, dir);
        var shA = clamp01(spd / 1800) * clamp01(inP) * (1 - seg(t, T.shoot[0] + 0.06, T.shoot[1]));
        if (shA > 0.01){
          ctx.save();
          ctx.globalAlpha = shA * 0.62;          /* 半透明，能透出背景 */
          ctx.fillStyle = C.shadow;
          ctx.translate(sp.x, sp.y);
          ctx.rotate(ang);                       /* 与蓝球同向 */
          ctx.beginPath();
          ctx.ellipse(0, 0, BALL_R * 0.78 * (1 + tail * 0.50), BALL_R * 0.78, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }

        /* ---------- 蓝球本体 ---------- */
        ctx.save();
        ctx.globalAlpha = clamp01(inP);
        ctx.fillStyle = C.blue;
        ctx.beginPath();
        if (tail > 0.03){
          ctx.translate(pos.x, pos.y);
          ctx.rotate(ang);
          ctx.ellipse(0, 0, R * (1 + tail * 0.85), R, 0, 0, Math.PI * 2);
        } else {
          ctx.arc(pos.x, pos.y, R, 0, Math.PI * 2);
        }
        ctx.fill();
        ctx.restore();
      }

      /* 当前飞行方向（单位向量）。触竖线落点处取「即将飞出的方向」，避免方向抖动 */
      function flightDir(t){
        for (var i = 0; i < BOUNCE.length - 1; i++){
          var a = BOUNCE[i], b = BOUNCE[i+1];
          if (t <= b[0]){
            var u = (t - a[0]) / (b[0] - a[0]);
            /* 落点前 12% 提前切换到下一段方向，让胶囊平滑转向 */
            if (u > 0.88 && i + 2 < BOUNCE.length){
              var c = BOUNCE[i+2];
              return norm2(c[1] - b[1], c[2] - b[2]);
            }
            return norm2(b[1] - a[1], b[2] - a[2]);
          }
        }
        return norm2(CX - BOUNCE[BOUNCE.length-1][1], CY - BOUNCE[BOUNCE.length-1][2]);
      }
      /* 当前速度（px/s）：出拍瞬间最大，接近对侧时衰减到很小（非线性） */
      function flightSpeed(t){
        for (var i = 0; i < BOUNCE.length - 1; i++){
          var a = BOUNCE[i], b = BOUNCE[i+1];
          if (t <= b[0]){
            var u = (t - a[0]) / (b[0] - a[0]);
            var dist = Math.hypot(b[1] - a[1], b[2] - a[2]);
            var dur  = b[0] - a[0];
            /* s = 1-(1-u)^p → ds/du = p(1-u)^(p-1) */
            var v = dist / dur * SPEED_P * Math.pow(1 - u, SPEED_P - 1);
            /* 落点瞬间速度归零（撞击），末段 4% 内衰减 */
            return v * clamp01((1 - u) / 0.04);
          }
        }
        /* 进环段 */
        var sh = seg(t, T.shoot[0], T.shoot[1]);
        var L = BOUNCE[BOUNCE.length-1];
        var v = Math.hypot(CX - L[1], CY - L[2]) / (T.shoot[1] - T.shoot[0]);
        return v * (1 - sh);
      }
      /* 灰球位置：沿当前飞行方向的反方向退固定距离，保证永远在蓝球正后方。
         （不用「滞后时间」推算——弹跳段很短，折返点附近滞后位置会落到另一段路径上） */
      function shadowPos(t, pos, dir){
        var spd = flightSpeed(t);
        var d = Math.min(SHADOW_DIST, spd * SHADOW_LAG);   /* 速度越慢跟得越近 */
        return { x: pos.x - dir.x * d, y: pos.y - dir.y * d };
      }
      function norm2(x, y){
        var l = Math.hypot(x, y) || 1;
        return { x: x / l, y: y / l };
      }

      /* ---------- 环 + 球 → 实心整体 → 虎鲸 ---------- */
      function drawDotAndOrca(t){
        var mg = seg(t, T.merge[0], T.merge[1]);
        if (mg <= 0) return;

        var m = seg(t, T.morph[0], T.morph[1]);
        if (m >= 1){ drawOrcaShape(); return; }

        /* 合并阶段：环与球连成一个实心整体。
           球半径从 BALL_R 涨到环外半径 RING_R_END —— 既填满环内空隙，
           又在视觉上「吞掉」白环，最终只留下一个实心圆；
           颜色同步从蓝过渡到 ink。 */
        var me0 = easeInOutCubic(mg);
        var solidR = lerp(BALL_R, RING_R_END, easeOutCubic(mg));
        var solidCol = mixHex(C.blue, C.ink, easeInOutCubic(mg));

        if (m <= 0){
          ctx.save();
          ctx.fillStyle = solidCol;
          ctx.beginPath();
          ctx.arc(CX, CY, solidR, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
          return;
        }

        /* 变形阶段：实心圆 → 虎鲸轮廓，尺寸与位置平滑过渡 */
        var me = easeInOutCubic(m);
        var scale = RING_R_END + (ORCA_SIZE / 2 - RING_R_END) * easeOutCubic(m);
        var centerY = CY + (ORCA_CY - CY) * me;

        ctx.save();
        ctx.translate(CX, centerY);
        ctx.scale(scale, scale);
        ctx.fillStyle = C.ink;
        ctx.beginPath();
        for (var i = 0; i < N; i++){
          var x = CIRCLE[i][0] + (ORCA[i][0] - CIRCLE[i][0]) * me;
          var y = CIRCLE[i][1] + (ORCA[i][1] - CIRCLE[i][1]) * me;
          if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        ctx.closePath();
        var hp = seg(m, 0.50, 1.0);
        if (hp > 0){
          for (var h = 0; h < HOLES.length; h++){
            var hole = HOLES[h];
            for (var k = 0; k < hole.length; k++){
              var hx = hole[k][0] * (0.60 + 0.40 * hp);
              var hy = hole[k][1] * (0.60 + 0.40 * hp);
              if (k === 0) ctx.moveTo(hx, hy); else ctx.lineTo(hx, hy);
            }
            ctx.closePath();
          }
        }
        ctx.fill('evenodd');
        ctx.restore();
      }

      function drawOrcaShape(){
        var scale = ORCA_SIZE / 2;
        ctx.save();
        ctx.translate(CX, ORCA_CY);
        ctx.scale(scale, scale);
        ctx.fillStyle = C.ink;
        ctx.beginPath();
        for (var i = 0; i < N; i++){
          if (i === 0) ctx.moveTo(ORCA[i][0], ORCA[i][1]);
          else ctx.lineTo(ORCA[i][0], ORCA[i][1]);
        }
        ctx.closePath();
        for (var h = 0; h < HOLES.length; h++){
          var hole = HOLES[h];
          for (var k = 0; k < hole.length; k++){
            if (k === 0) ctx.moveTo(hole[k][0], hole[k][1]);
            else ctx.lineTo(hole[k][0], hole[k][1]);
          }
          ctx.closePath();
        }
        ctx.fill('evenodd');
        ctx.restore();
      }

      /* ---------- 打字机文字 ---------- */
      function drawText(t){
        var p = seg(t, T.type[0], T.type[1]);
        if (p <= 0) return;

        var n = TEXT.length;
        var shown = Math.floor(p * n + 0.0001);
        if (p >= 1) shown = n;

        ctx.save();
        ctx.font = FONT_PX + 'px "DSH Typewriter", "Lucida Sans Typewriter", "Courier New", monospace';
        ctx.textBaseline = 'middle';
        ctx.textAlign = 'left';
        ctx.fillStyle = C.ink;

        for (var i = 0; i < shown; i++){
          var x  = TEXT_X0 + i * (CH_W + TRACK);
          var ct = T.type[0] + (i / n) * (T.type[1] - T.type[0]);
          var cp = seg(t, ct, ct + 0.09);
          var dy = (1 - easeOutCubic(cp)) * 6;
          ctx.globalAlpha = 0.55 + 0.45 * easeOutCubic(cp);
          ctx.fillText(TEXT.charAt(i), x, TEXT_Y + dy);
        }

        /* 光标：打字时常亮，打完后闪 0.3s 熄灭 */
        var curX = TEXT_X0 + shown * (CH_W + TRACK) - TRACK * 0.5;
        var blink = 0;
        if (p < 1){
          blink = 1;
        } else {
          var after = t - T.type[1];
          var LIFE = 0.30;
          if (after < LIFE){
            blink = (Math.floor(after / 0.075) % 2 === 0) ? 1 : 0.2;
            blink *= 1 - seg(after, LIFE - 0.08, LIFE);
          }
        }
        if (blink > 0){
          ctx.globalAlpha = blink;
          ctx.fillStyle = C.blue;
          roundRect(ctx, curX - 5, TEXT_Y - FONT_PX * 0.46, 10, FONT_PX * 0.92, 2);
          ctx.fill();
        }
        ctx.restore();
      }

      /* ---------- 工具 ---------- */
      function roundRect(c, x, y, w, h, r){
        r = Math.min(r, w/2, h/2);
        c.beginPath();
        c.moveTo(x + r, y);
        c.lineTo(x + w - r, y);
        c.arcTo(x + w, y, x + w, y + r, r);
        c.lineTo(x + w, y + h - r);
        c.arcTo(x + w, y + h, x + w - r, y + h, r);
        c.lineTo(x + r, y + h);
        c.arcTo(x, y + h, x, y + h - r, r);
        c.lineTo(x, y + r);
        c.arcTo(x, y, x + r, y, r);
        c.closePath();
      }
      function hex2rgb(h){
        return [parseInt(h.substr(1,2),16), parseInt(h.substr(3,2),16), parseInt(h.substr(5,2),16)];
      }
      function mixHex(a, b, t){
        var A = hex2rgb(a), B = hex2rgb(b);
        return 'rgb(' + Math.round(A[0] + (B[0]-A[0])*t) + ',' +
                        Math.round(A[1] + (B[1]-A[1])*t) + ',' +
                        Math.round(A[2] + (B[2]-A[2])*t) + ')';
      }

      /* ============================================================
         播放控制（与源动画同名同方法；dispose 是插件生命周期需要的补充）
         ============================================================ */
      var running = false, t0 = 0, rafId = null, finishTimer = null;
      var frameIndex = 0, drawnIndex = 0, frameStep = 1;
      var periodSamples = [], lastTick = 0;
      var onFinishCb = null;

      function clearFinishTimer(){
        if (finishTimer !== null){ clearTimeout(finishTimer); finishTimer = null; }
      }

      function fireFinish(){
        clearFinishTimer();
        if (rafId){ cancelAnimationFrame(rafId); rafId = null; }
        running = false;
        currentT = DURATION;
        draw(currentT);
        var cb = onFinishCb;
        onFinishCb = null;
        if (cb){ try{ cb(); }catch(e){ console.error(e); } }
      }

      /* 高刷屏（120/144/240Hz）按显示周期抽帧，把绘制压到约 60fps；
         60Hz 屏上 frameStep 恒为 1，行为与原来一致。 */
      function updateFrameStep(now){
        if (lastTick > 0 && periodSamples.length < 8){
          var period = now - lastTick;
          if (period > 0 && period < 200) periodSamples.push(period);
          if (periodSamples.length === 8){
            var sorted = periodSamples.slice().sort(function(a, b){ return a - b; });
            var display = sorted[4] || 16.7;
            frameStep = Math.max(1, Math.floor((FRAME_MS + 0.5) / display));
          }
        }
        lastTick = now;
      }

      function tick(now){
        if (!running) return;
        frameIndex++;
        updateFrameStep(now);

        var el = (now - t0) / 1000;
        if (el >= DURATION){ fireFinish(); return; }

        if (frameIndex - drawnIndex < frameStep){
          rafId = requestAnimationFrame(tick);
          return;
        }
        drawnIndex = frameIndex;

        currentT = el;
        draw(currentT);

        /* 打字光标在 QUIET_T 熄灭，此后到 7s 画面完全静止：
           停掉 rAF，只留一个计时器等结束，避免空转重绘约 2 秒。 */
        if (el >= QUIET_T){
          rafId = null;
          finishTimer = setTimeout(fireFinish, Math.max(0, (DURATION - el) * 1000));
          return;
        }
        rafId = requestAnimationFrame(tick);
      }

      var Splash = {
        duration: DURATION,
        play: function(opts){
          opts = opts || {};
          if (rafId){ cancelAnimationFrame(rafId); rafId = null; }
          clearFinishTimer();
          onFinishCb = opts.onFinish || null;
          resize();
          running = true; currentT = 0; t0 = performance.now();
          frameIndex = 0; drawnIndex = 0; frameStep = 1;
          periodSamples = []; lastTick = 0;
          rafId = requestAnimationFrame(tick);
          return Splash;
        },
        pause: function(){
          running = false;
          if (rafId){ cancelAnimationFrame(rafId); rafId = null; }
          clearFinishTimer();
          return Splash;
        },
        finish: function(){
          fireFinish();
          return Splash;
        },
        seek: function(sec){
          running = false;
          if (rafId){ cancelAnimationFrame(rafId); rafId = null; }
          clearFinishTimer();
          currentT = Math.max(0, Math.min(DURATION, sec));
          draw(currentT);
          return Splash;
        },
        /* 主题切换等场景需要重绘当前帧；静止段没有 rAF，靠它刷新配色 */
        redraw: function(){
          draw(currentT);
          return Splash;
        },
        onFinish: function(cb){ onFinishCb = cb; return Splash; },
        isPlaying: function(){ return running; },
        /* 卸载时回收 rAF、计时器、resize/DPR 监听与 ResizeObserver，不留残留 */
        dispose: function(){
          running = false;
          if (rafId){ cancelAnimationFrame(rafId); rafId = null; }
          clearFinishTimer();
          onFinishCb = null;
          while (disposers.length){
            try { disposers.pop()(); } catch (e){}
          }
          return Splash;
        }
      };

      resize();
      return Splash;
    }

    /* ============================================================
       客户端运行时状态：先问 Host half 是否挂起（冲突检测），再决定是否渲染。
       本地包没有 host.call 通道（那是动态 Cordis 包的私有 RPC），
       因此 Host half 用一条只读 Web 路由把同一份状态发给浏览器。
       ============================================================ */
    function runtimeUrl() {
      var base = new URL(document.baseURI)
      base.search = ''
      base.hash = ''
      if (base.pathname.slice(-1) !== '/') base.pathname += '/'
      return new URL('deepseek-splash/runtime', base)
    }

    /** 把 Host half 的响应收敛成可用的运行时对象。 */
    function normalizeRuntime(data) {
      var object = data !== null && typeof data === 'object' ? data : {}
      return {
        suspended: object.suspended === true,
        reason: typeof object.reason === 'string' ? object.reason : null,
        fadeMs: Number.isFinite(object.fadeMs) ? Math.max(250, Math.round(object.fadeMs)) : 350,
        followTheme: object.followTheme !== false,
      }
    }

    async function fetchRuntime(signal) {
      var response = await fetch(runtimeUrl(), {
        method: 'GET',
        cache: 'no-store',
        headers: { accept: 'application/json' },
        signal: signal,
      })
      if (!response.ok) throw new Error('HTTP ' + response.status)
      return normalizeRuntime(await response.json())
    }

    /* 修饰键不算「任意键」：按下它们不跳过 */
    var MODIFIER_KEYS = {
      Shift: 1, Control: 1, Alt: 1, Meta: 1, AltGraph: 1,
      CapsLock: 1, NumLock: 1, ScrollLock: 1, Fn: 1, OS: 1,
    }

    /**
     * 移除 Host 注入的 index 静态覆盖层（盖住 React 首帧前的 boot spinner）。
     * 真实覆盖层已能画出不透明第一帧，或已确定不渲染时才调用；没有注入层时只是无人监听。
     */
    function dismissBootLayer() {
      try {
        if (typeof document !== 'undefined') document.dispatchEvent(new Event('dsh-splash:mounted'))
      } catch (error) { /* 事件派发失败不影响覆盖层自身 */ }
    }

    /**
     * 全屏覆盖层：首帧就铺出不透明底色并立即起播，不等待 Host 状态与字体加载，
     * 消除挂载后到动画出现之间的应用闪现；Host 判定挂起时立即卸载。
     * 任意键/点击跳过或自然结束都从 opacity 1 渐出到 0，结束后卸载。
     */
    function SplashOverlay(props) {
      var services = props.services
      var runtimeState = props.runtimeState
      var readyRuntime = runtimeState.status === 'ready' ? runtimeState.value : null
      var initiallySuspended = runtimeState.status === 'failed' ||
        (readyRuntime !== null && readyRuntime.suspended === true)
      var paletteRef = React.useRef(null)
      if (paletteRef.current === null) {
        paletteRef.current = resolvePalette(
          services.readColorScheme(),
          readyRuntime === null ? true : readyRuntime.followTheme,
        )
      }
      var [phase, setPhase] = React.useState(initiallySuspended ? 'suspended' : 'playing')
      var [runtime, setRuntime] = React.useState(readyRuntime)
      var [background, setBackground] = React.useState(paletteRef.current.bg)
      var phaseRef = React.useRef(phase)
      var runtimeRef = React.useRef(readyRuntime)
      var fadingRef = React.useRef(false)
      var layerRef = React.useRef(null)
      var canvasRef = React.useRef(null)
      var splashRef = React.useRef(null)
      var followThemeRef = React.useRef(readyRuntime === null ? true : readyRuntime.followTheme)
      phaseRef.current = phase
      runtimeRef.current = runtime

      /* 跳过 / 自然结束统一入口：暂停动画，按 fadeMs 渐出，绝不重复触发 */
      var beginFade = React.useCallback(function () {
        if (phaseRef.current !== 'playing' || fadingRef.current) return
        fadingRef.current = true
        var splash = splashRef.current
        if (splash !== null) {
          try { splash.pause() } catch (error) { console.error('deepseek-splash: pause failed', error) }
        }
        var runtimeNow = runtimeRef.current
        var ms = runtimeNow !== null && Number.isFinite(runtimeNow.fadeMs) ? runtimeNow.fadeMs : 350
        var layer = layerRef.current
        if (layer !== null) {
          try {
            layer.style.transition = 'opacity ' + ms + 'ms linear'
            requestAnimationFrame(function () { layer.style.opacity = '0' })
          } catch (error) { console.error('deepseek-splash: fade failed', error) }
        }
        setPhase('fading')
      }, [])

      /* 挂载：用 apply 阶段就取好的运行时状态；仍在路上则到达后决定是否立即卸载 */
      React.useEffect(function () {
        if (initiallySuspended) {
          dismissBootLayer()
          return undefined
        }
        var active = true
        function settle(next) {
          if (!active) return
          if (next === null) {
            console.error('deepseek-splash: runtime state unavailable, splash suspended')
            if (phaseRef.current === 'playing') setPhase('suspended')
            return
          }
          if (next.suspended) {
            console.log('deepseek-splash: splash suspended (' + (next.reason || 'unspecified') + ')')
            if (phaseRef.current === 'playing') setPhase('suspended')
            return
          }
          if (phaseRef.current !== 'playing') return
          followThemeRef.current = next.followTheme
          setRuntime(next)
          var palette = resolvePalette(services.readColorScheme(), next.followTheme)
          Object.assign(paletteRef.current, palette)
          setBackground(palette.bg)
          if (splashRef.current !== null) {
            try { splashRef.current.redraw() } catch (error) { console.error('deepseek-splash: redraw failed', error) }
          }
        }
        if (runtimeState.status === 'ready') settle(runtimeState.value)
        else if (runtimeState.status === 'failed') settle(null)
        else runtimeState.promise.then(settle)
        var unsubscribe = services.subscribeTheme(function (snapshot) {
          if (!active) return
          var scheme = snapshot !== null && snapshot !== undefined && snapshot.active !== null && snapshot.active !== undefined
            ? snapshot.active.colorScheme
            : services.readColorScheme()
          var palette = resolvePalette(scheme, followThemeRef.current)
          Object.assign(paletteRef.current, palette)
          setBackground(palette.bg)
          if (splashRef.current !== null) {
            try { splashRef.current.redraw() } catch (error) { console.error('deepseek-splash: redraw failed', error) }
          }
        })
        return function () {
          active = false
          unsubscribe()
        }
      }, [])

      /* 播放：挂载即起播，字体在后台预载（正文 3.62s 才出现，不必阻塞首帧），卸载时回收全部资源 */
      React.useEffect(function () {
        if (phase !== 'playing') return undefined
        var canvas = canvasRef.current
        if (canvas === null) return undefined
        /* 覆盖层已带不透明底色挂上：移除 index 静态层，切换不可见 */
        dismissBootLayer()
        var splash
        try {
          splash = createSplash(canvas, paletteRef.current, detectGpu())
        } catch (error) {
          console.error('deepseek-splash: animation failed to initialize', error)
          return undefined
        }
        splashRef.current = splash
        try { splash.play({ onFinish: beginFade }) } catch (error) {
          console.error('deepseek-splash: animation failed to play', error)
        }
        /* 打字机文字 3.62s 才出现：推迟到约 3.0s 再解码字体，避开动画最忙的开头；
           解码没赶上时由度量兼容的等宽 fallback 兜住，几乎不可见。 */
        var fontTimer = setTimeout(function () {
          fontTimer = null
          var fonts = typeof document !== 'undefined' ? document.fonts : undefined
          if (fonts !== undefined && typeof fonts.load === 'function') {
            try {
              var loading = fonts.load(FONT_PX + 'px "DSH Typewriter"', TEXT)
              if (loading !== null && loading !== undefined && typeof loading.then === 'function') {
                loading.then(function () {}, function () {})
              }
            } catch (error) { /* canvas text falls back to the metric-compatible monospace */ }
          }
        }, FONT_PRELOAD_MS)
        return function () {
          if (fontTimer !== null) { clearTimeout(fontTimer); fontTimer = null }
          try { splash.dispose() } catch (error) { console.error('deepseek-splash: dispose failed', error) }
          splashRef.current = null
        }
      }, [phase, beginFade])

      /* 任意非修饰键跳过 */
      React.useEffect(function () {
        if (phase !== 'playing') return undefined
        function onKeyDown(event) {
          if (event === null || event === undefined || event.isComposing || event.repeat) return
          var key = event.key
          if (typeof key !== 'string' || key === '' || MODIFIER_KEYS[key] === 1) return
          beginFade()
        }
        window.addEventListener('keydown', onKeyDown, true)
        return function () { window.removeEventListener('keydown', onKeyDown, true) }
      }, [phase, beginFade])

      /* 渐出计时：结束后卸载组件 */
      React.useEffect(function () {
        if (phase !== 'fading') return undefined
        var runtimeNow = runtimeRef.current
        var ms = runtimeNow !== null && Number.isFinite(runtimeNow.fadeMs) ? runtimeNow.fadeMs : 350
        var timer = setTimeout(function () { setPhase('done') }, ms + 40)
        return function () { clearTimeout(timer) }
      }, [phase])

      if (phase === 'suspended' || phase === 'done') return null

      return h('div', {
        ref: layerRef,
        'aria-hidden': true,
        onClick: beginFade,
        style: {
          position: 'fixed',
          top: 0, right: 0, bottom: 0, left: 0,
          zIndex: 2147483000,
          background: background,
          pointerEvents: 'auto',
        },
      }, h('canvas', {
        ref: canvasRef,
        style: {
          display: 'block',
          position: 'absolute',
          left: '50%',
          top: '50%',
          transform: 'translate(-50%, -50%)',
          width: '0px',
          height: '0px',
          background: background,
        },
      }))
    }

    return {
      inject: ['slots'],
      apply(ctx) {
        try {
          /* 内嵌字体随插件生命周期挂到 <head>，卸载时移除 */
          ctx.effect(function () {
            var style = document.createElement('style')
            style.setAttribute('data-deepseek-splash', '')
            style.textContent = FONT_FACE
            document.head.appendChild(style)
            return function () { style.remove() }
          }, 'deepseek-splash/font-face')

          /* theme 服务要等 slots/locale/remote/configForms 就绪后才 provide，apply 时通常还没有，
             因此每次现取；服务未就绪时读 theme 启动脚本写在 DOM 上的已解析配色。 */
          function readColorScheme() {
            try {
              var theme = ctx.get('theme')
              if (theme !== undefined && theme !== null && typeof theme.getTheme === 'function') {
                var snapshot = theme.getTheme()
                if (snapshot !== null && snapshot !== undefined && snapshot.active !== null && snapshot.active !== undefined) {
                  return snapshot.active.colorScheme
                }
              }
            } catch (error) { /* theme 尚未就绪，走下面的启动配色 */ }
            try {
              if (typeof document !== 'undefined' && document.body !== null && document.body !== undefined) {
                if (typeof document.body.hasAttribute === 'function' && document.body.hasAttribute('data-ds-dark-theme')) return 'dark'
                var root = document.documentElement
                var source = root !== null && root !== undefined && root.dataset !== undefined
                  ? root.dataset.dsThemeSource
                  : undefined
                if (source === 'light' || source === 'dark') return source
                if (source === 'system' && typeof matchMedia === 'function') {
                  return matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
                }
              }
            } catch (error) { /* 无 DOM（探针环境）时保持未知 */ }
            return undefined
          }
          var services = {
            readColorScheme: readColorScheme,
            subscribeTheme(listener) {
              try {
                return ctx.on('theme/change', function (snapshot) {
                  try { listener(snapshot) } catch (error) { console.error(error) }
                })
              } catch (error) {
                return function () {}
              }
            },
          }
          var slots = ctx.get('slots')
          if (slots === undefined) {
            console.error('deepseek-splash: slots service unavailable, splash disabled')
            return
          }
          /* Host 状态在 apply 阶段就开始取：组件挂载时多半已就绪，冲突挂起也不会先闪一屏底色 */
          var runtimeState = { status: 'pending' }
          runtimeState.promise = fetchRuntime().then(function (value) {
            runtimeState.status = 'ready'
            runtimeState.value = value
            return value
          }, function () {
            runtimeState.status = 'failed'
            return null
          })
          var Overlay = function (props) {
            return h(SplashOverlay, Object.assign({}, props, { services: services, runtimeState: runtimeState }))
          }
          ctx.effect(function () {
            return slots.inject('shell.overlay', function () {
              return slots.register({
                name: 'shell.overlay',
                id: 'deepseek-splash',
                order: 9999,
              }, Overlay)
            })
          }, 'deepseek-splash/overlay')
        } catch (error) {
          console.error('deepseek-splash: client half failed, splash disabled', error)
        }
      },
    }
  },
})
