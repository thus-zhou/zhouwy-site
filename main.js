{
'use strict';
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const mix = (a, b, t) => a + (b - a) * t;
const ease = t => t * t * (3 - 2 * t);
const span = (a, b, t) => ease(clamp((t - a) / (b - a)));
const outExpo = t => t >= 1 ? 1 : 1 - Math.pow(2, -10 * t);
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = matchMedia('(hover: hover) and (pointer: fine)').matches;
const A = 'assets/', FILM = A + 'film/';
const VER = '?v=1'; // film/ 在浏览器里缓存 30 天，换素材后把数字加 1
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

/* ===== 人物素材 =====
   横版一套、手机竖版一套，film/ 里的全部由 build_film.py 生成（48 帧/秒）。
   idle：首屏待机循环；head：从左转到右的头部，跟着鼠标走；clips：滚动驱动的三段。
   plate：没有人物的空墙，用来稳住墙面。
   face：图里脸的位置（相对图片宽高）；focus：窗口比图窄时尽量放在中间的横向位置。 */
const CHARS = {
  wide: {base: A + 'final.webp', idle: FILM + 'idle.mp4' + VER, head: FILM + 'head.mp4' + VER, mask: FILM + 'head-mask.webp' + VER, plate: FILM + 'floor.webp' + VER, clips: ['seg1', 'seg2', 'seg3'], face: {x: .645, y: .33}, focus: .64},
  tall: {base: A + 'mobile/m_master.webp', plate: FILM + 'm-floor.webp' + VER, clips: ['m1', 'm2', 'm3'], face: {x: .5, y: .45}, focus: .5}
};
const isPortrait = () => innerWidth <= 820 && innerHeight > innerWidth;
let charKey = isPortrait() ? 'tall' : 'wide', CHAR = CHARS[charKey];

/* ===== 内容 ===== */
const TIMELINE = [
  {y: '2024', t: '清华大学 水利水电工程系', d: '本科在读，辅修经济与金融。'},
  {y: '2026.05', t: '海上风电模型实验', d: '本科生科研项目，负责模型设计、组装、追踪代码优化和拍摄。'},
  {y: '2026.11', t: 'Openthu 开源发布', d: '用 MCP 和命令行连接校园服务的助手。'},
  {y: '2026.12', t: 'ChapterWhale 0.8.5', d: '无人值守的 AI 小说写作与发布插件。'},
  {y: '2026.12', t: '加密货币量化回测', d: '滚动样本外检验现货与永续策略。'}
];

const CATS = [
  {id: 'ai', name: 'AI 工具', en: 'AI TOOLS', c: '#3f7d5c', cover: 'cover-chapterwhale', desc: '把大模型做成每天真的能用的工具。'},
  {id: 'quant', name: '量化研究', en: 'QUANT RESEARCH', c: '#2f6a8f', cover: 'cover-quant', desc: '先看风险，再看收益，用样本外数据说话。'},
  {id: 'eng', name: '工程实验', en: 'ENGINEERING', c: '#8a5a2b', cover: 'cover-wind', desc: '从模型设计到运动追踪，在水里验证。'}
];

const WORKS = [
  {
    id: 'chapterwhale', cat: 'ai', cover: 'cover-chapterwhale', title: 'ChapterWhale 码章鲸', year: '2026',
    sub: '全自动小说写作与发布插件',
    role: '个人项目：产品设计、开发、测试与发布',
    intro: '运行在 DeepSeek Harness 里的无人值守小说工作台。连上模型、设好任务后，它按计划写章节、审稿修订，再发布到番茄小说并核对发布状态。',
    nums: [
      {b: '0.8.5', s: '已发布版本，npm 包与安装包同步'},
      {b: '2,000+', s: '后端自动化测试（0.8.0 发布时）'},
      {b: '2', s: '桌面平台：Windows 与 macOS'}
    ],
    points: [
      '对话式写作 Agent：左栏对话、右栏正文，改动以章节差异呈现，作者确认后才写入。',
      '可靠性：审稿与质量门禁、每日花费上限和统一费用账本、版本回退与崩溃恢复。',
      '交付：Windows 与 macOS 安装包和 npm 包，CI 里跑通两个平台的安装首启。'
    ],
    imgs: ['cw-dashboard', 'cw-agent', 'cw-automation'],
    link: {href: 'https://github.com/thus-zhou/dsh-chapter-whale', label: '在 GitHub 查看'}
  },
  {
    id: 'openthu', cat: 'ai', cover: 'cover-openthu', title: 'Openthu', year: '2026',
    sub: '开放的清华校园服务助手',
    role: '个人项目：设计与开发',
    intro: '通过 MCP 或命令行，把网络学堂、图书馆、体育场馆、校园服务目录和学校模型服务接到 AI 助手里。独立社区项目，与学校官方无隶属关系。',
    nums: [
      {b: '29', s: '个 MCP 工具'},
      {b: '0.1.0', s: '开源预览版（MIT），2026 年 11 月发布'}
    ],
    points: [
      '查询和办理都走登记过的操作，能做什么、哪里受阻，一条命令就能看清。',
      '先读后办：办理分预览、本人确认、执行、核对结果四步，准备好不等于已提交。',
      '正在做 0.2.0：统一日程与日历导出、本地只读看板、课程资料中心。'
    ],
    term: true,
    link: {href: 'https://github.com/thus-zhou/Openthu', label: '在 GitHub 查看'}
  },
  {
    id: 'quant', cat: 'quant', cover: 'cover-quant', title: '加密货币量化回测', year: '2026',
    sub: '现货与永续合约的策略研究',
    role: '个人研究：数据处理、回测引擎、策略比较与报告',
    intro: '用公开历史行情比较 8 类常见策略。参数只用测试窗口之前的数据来选（滚动样本外），并计入手续费、滑点、资金费和强平。',
    nums: [
      {b: '1.77', s: '组合策略样本外夏普（买入持有 1.32）'},
      {b: '-16.7%', s: '组合策略最大回撤（买入持有 -81.6%）'},
      {b: '+10.1%', s: '选策略时没看过的熊市留出期（买入持有 -50.2%）'}
    ],
    points: [
      '趋势跟踪是唯一在样本外稳定跑赢买入持有风险收益比的一类：收益不一定更高，但最大回撤从约 -80% 降到 -20% 到 -40%。',
      '均值回归和网格在 2020 年后的样本外基本不赚钱；杠杆只放大回撤，100 倍杠杆在任何持有方式下都会亏光。',
      '也写明了局限：按约 141 次试验校正后，最好的策略也不算统计显著；换一批币检验时，唐奇安突破比组合策略更稳。'
    ],
    note: '选择期 2020-01 至 2025-06，留出期 2025-07 起；BTC、ETH、SOL、BNB 等权，4 小时 K 线，数据截至 2026-12-05。回测结果不代表未来收益。',
    imgs: ['quant-oos', 'quant-holdout']
  },
  {
    id: 'wind', cat: 'eng', cover: 'cover-wind', title: '柔性风帆海上风电实验', year: '2026',
    sub: '柔性风帆式垂直轴漂浮风机模型的动力特性实验',
    role: '团队项目，我负责：模型设计、组装、追踪代码优化、拍摄',
    intro: '学推计划支持的本科生科研项目，2026 年 5 月开始。浮式风机既受来风驱动，也随平台运动。实验把模型做出来放进水里，再用视频把平台的运动测出来。',
    points: [
      '模型：三次迭代，从概念渲染、三维建模到下水的实物；正式模型理论吃水约 9 cm，排水体积约为所需的 1.9 倍。',
      '追踪代码：逐帧识别 ArUco 标签，光流补漏检，滤波后连续输出纵荡、垂荡、纵摇三个自由度。',
      '结果：三组漂浮实验都完整提取了运动，纵摇共有约 1.7 Hz 的峰值。目前是二维平面解算，还没和外部真值比对，属于初步结果。'
    ],
    imgs: ['wind-concept', 'wind-cad', 'wind-model', 'wind-tracking', 'wind-signals']
  }
];
const CATMAP = Object.fromEntries(CATS.map(c => [c.id, c]));
const img = k => A + 'works/' + k + '.webp';
const TERM = `<div class="term"><div class="bar"><i></i><i></i><i></i></div><s>$</s> openthu services --query <b>图书馆</b><br><em>›</em> 图书馆座位预约 · 开放时间 · 馆藏检索<br><s>$</s> openthu describe --service <b>learn</b><br><em>›</em> 读取课程、公告、作业与文件<br><em>›</em> 办理前预览，办完核对返回状态<br><s>$</s> openthu-doctor<br><em>›</em> 版本、资源布局与能力状态 <b>OK</b></div>`;

/* ===== 履历渲染 ===== */
const tl = $('#timeline');
tl.innerHTML = TIMELINE.map(r => `<li><span class="y">${esc(r.y)}</span><div><b>${esc(r.t)}</b><span>${esc(r.d)}</span></div></li>`).join('');
const tlItems = $$('li', tl);

/* ===== 指针 ===== */
const ptr = {x: innerWidth * .5, y: innerHeight * .4, has: false, lx: -1, ly: -1, moved: 0};
addEventListener('pointermove', e => {
  ptr.x = e.clientX; ptr.y = e.clientY; ptr.has = true; ptr.moved = performance.now();
  if (ptr.lx < 0) { ptr.lx = ptr.x; ptr.ly = ptr.y; }
}, {passive: true});
addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse') ptr.lx = -1; }, {passive: true});

// 阻尼弹簧（临界阻尼，不会来回晃）：返回 [新位置, 新速度]。全页的运动都用它，起步和停下都是渐变的
function damp(x, to, vel, time, dt, max = 1e9) {
  const w = 2 / time, q = w * dt, e = 1 / (1 + q + .48 * q * q + .235 * q * q * q);
  const d = clamp(x - to, -max * time, max * time), tmp = (vel + w * d) * dt;
  return [x - d + (d + tmp) * e, (vel - w * tmp) * e];
}

/* ===== 画面（WebGL） ===== */
const cv = $('#actor');
const GLOPT = {alpha: false, antialias: false, powerPreference: 'high-performance'};
let gl = cv.getContext('webgl2', GLOPT);
const gl2 = !!gl;
if (!gl) gl = cv.getContext('webgl', GLOPT);
const actor = {aspect: 16 / 9, ready: false};
let fallbackImg = null;

// 转头区域（1920×1080 坐标的 x, y, 宽, 高）和帧数，要和 build_film.py 一致
const HEAD_BOX = [900, 36, 660, 844], HEAD_N = 49, FPS = 48;
const VS = 'attribute vec2 p;varying vec2 v;void main(){v=p*.5+.5;gl_Position=vec4(p,0.,1.);}';
const FS = `precision highp float;
varying vec2 v;
uniform sampler2D uA,uI,uH1,uH2,uM,uVA,uVB,uW,uP;
uniform float uIw,uHm,uHw,uV,uVm,uTime,uWater,uPitch,uGrain,uKey,uDust,uLight;
uniform vec4 uRect,uBox;uniform vec2 uRes,uFace,uCell,uPan;
vec3 clip(vec2 t){return mix(texture2D(uVA,t).rgb,texture2D(uVB,t).rgb,uVm);}
// 机位不动的片段：和空墙几乎一样的地方直接用空墙，压缩视频每个关键帧的墙面闪动就看不见了
vec3 steady(vec2 t){
  vec3 c=clip(t);
  if(uKey<=0.)return c;
  vec3 p=texture2D(uP,t).rgb;vec2 e=vec2(.0022,.0039);
  vec3 d=(c-p)*2.+clip(t+e)-texture2D(uP,t+e).rgb+clip(t-e)-texture2D(uP,t-e).rgb;
  e.x=-e.x;
  d+=clip(t+e)-texture2D(uP,t+e).rgb+clip(t-e)-texture2D(uP,t-e).rgb;
  d=abs(d)/6.;
  return mix(c,p,uKey*(1.-smoothstep(.018,.05,max(d.r,max(d.g,d.b)))));
}
vec3 scene(vec2 t){
  vec3 c=vec3(0.);
  if(uV<1.){
    // 抬头低头：脸中间比轮廓动得多，看起来像球面在转
    vec2 d=(t-uFace)/vec2(.15,.3);float r=dot(d,d),w=max(0.,1.-r);
    w*=w*(3.-2.*w);
    vec2 s=t;
    s.y-=uPitch*.02*w;
    c=texture2D(uA,s).rgb;
    if(uIw>0.)c=mix(c,texture2D(uI,s).rgb,uIw);
    vec2 q=(s-uBox.xy)/uBox.zw;
    if(uHw>0.&&q.x>0.&&q.y>0.&&q.x<1.&&q.y<1.){
      vec3 h=mix(texture2D(uH1,q).rgb,texture2D(uH2,q).rgb,uHm);
      c=mix(c,h,texture2D(uM,q).r*uHw);
    }
  }
  if(uV>0.)c=mix(c,steady(t),uV);
  return c;
}
float hash(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
// 空气里的灰尘：三层远近不同的光点，慢慢往上飘、闪烁，近的跟鼠标视差大一些
float dust(vec2 f,float t){
  float a=0.;
  for(int i=0;i<3;i++){
    float s=float(i),cs=70.+s*55.;
    vec2 p=(f+uPan*(.4+.5*s))/cs+vec2(t*(.012+.01*s),-t*(.03+.018*s));
    vec2 id=floor(p),q=fract(p);
    float h=hash(id+s*19.7);
    if(h<.7)continue;
    vec2 c=vec2(hash(id+3.1+s),hash(id+7.7+s))*.7+.15+.1*vec2(sin(t*.7+h*40.),cos(t*.6+h*30.));
    float r=.022+.035*fract(h*13.)+s*.01;
    float tw=.55+.45*sin(t*(.8+h*1.7)+h*50.);
    a+=smoothstep(r,r*.15,length(q-c))*tw*(.45+.3*s);
  }
  return a;
}
void main(){
  vec2 s=vec2(v.x,1.-v.y),off=vec2(0.);float hi=0.;
  if(uWater>0.){
    float l=texture2D(uW,v-vec2(uCell.x,0.)).r,r=texture2D(uW,v+vec2(uCell.x,0.)).r;
    float b=texture2D(uW,v-vec2(0.,uCell.y)).r,t=texture2D(uW,v+vec2(0.,uCell.y)).r;
    vec2 g=vec2(r-l,b-t);
    off=g*.05;
    hi=dot(g,vec2(-.55,-.83));
    hi=max(hi-.03,0.)*.55+min(hi+.03,0.)*.22;
  }
  vec2 t=((s-off)*uRes-uRect.xy)/uRect.zw;
  vec3 c=scene(t);
  c+=hi*(.35+c);
  c*=1.+uLight;
  if(uDust>0.){vec2 f=gl_FragCoord.xy/uRes.y*1000.;c+=dust(f,uTime)*uDust*smoothstep(.05,.55,v.y)*vec3(1.,.92,.76)*.085;}
  c+=(hash(gl_FragCoord.xy+floor(fract(uTime)*97.)*vec2(17.,31.))-.5)*uGrain;
  gl_FragColor=vec4(c,1.);
}`;
// 水面：高度场，鼠标划过时压下去一条沟，波纹自己扩散、碰撞、平息
const WATER_FS = `precision highp float;
varying vec2 v;uniform sampler2D uW;uniform vec2 uCell;uniform vec4 uSeg;uniform vec2 uHit;uniform float uAsp;
void main(){
  vec2 c=texture2D(uW,v).rg;
  float a=(texture2D(uW,v+vec2(uCell.x,0.)).r+texture2D(uW,v-vec2(uCell.x,0.)).r+texture2D(uW,v+vec2(0.,uCell.y)).r+texture2D(uW,v-vec2(0.,uCell.y)).r)*.25;
  c.g=(c.g+(a-c.r)*1.5)*.978;
  c.r=(c.r+c.g)*.996;
  vec2 k=vec2(uAsp,1.),p=(v-uSeg.xy)*k,d=(uSeg.zw-uSeg.xy)*k;
  float h=clamp(dot(p,d)/max(dot(d,d),1e-6),0.,1.);
  p-=d*h;
  c.r-=uHit.x*exp(-dot(p,p)/uHit.y);
  gl_FragColor=vec4(clamp(c,-2.,2.),0.,1.);
}`;
const U = {}; // 两个程序各自的 uniform 位置
let prog, waterProg, texBase, texIdle, texMask, texPlate;
const UNITS = {uA: 0, uI: 1, uH1: 2, uH2: 3, uM: 4, uVA: 5, uVB: 6, uW: 7, uP: 8};
const bind = (unit, t) => { gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, t); };

function program(fs) {
  const sh = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s)); return s; };
  const p = gl.createProgram();
  gl.attachShader(p, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(p, sh(gl.FRAGMENT_SHADER, fs));
  gl.bindAttribLocation(p, 0, 'p');
  gl.linkProgram(p);
  if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error('link');
  gl.useProgram(p);
  const u = {};
  for (let i = 0, n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); i < n; i++) {
    const k = gl.getActiveUniform(p, i).name;
    u[k] = gl.getUniformLocation(p, k);
    if (k in UNITS) gl.uniform1i(u[k], UNITS[k]);
  }
  return [p, u];
}
// 建贴图、传图都借用第 0 个单元；画之前会把用到的贴图全部重新绑一遍
function mkTex() {
  const t = gl.createTexture();
  bind(0, t);
  for (const [k, w] of [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR]]) gl.texParameteri(gl.TEXTURE_2D, k, w);
  return t;
}
function upload(t, src) { bind(0, t); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, src); return t; }
const loadImg = src => new Promise((ok, no) => { const i = new Image(); i.decoding = 'async'; i.onload = () => ok(i); i.onerror = no; i.src = src; });

/* 下载文件，顺便统计进度（加载页用） */
const progress = {};
async function fetchBuf(src, signal) {
  const res = await fetch(src, {signal});
  if (!res.ok) throw new Error('HTTP ' + res.status);
  const total = +res.headers.get('content-length') || 0;
  if (!res.body || !total || !(src in progress)) { const b = await res.arrayBuffer(); if (src in progress) progress[src] = 1; return b; }
  const rd = res.body.getReader(), parts = [];
  let got = 0;
  for (;;) {
    const {done, value} = await rd.read();
    if (done) break;
    parts.push(value); got += value.length;
    progress[src] = Math.min(1, got / total);
  }
  return new Blob(parts).arrayBuffer();
}

/* ===== 水面 ===== */
const water = {on: false, w: 0, h: 0, t: [], f: [], i: 0, acc: 0, calm: 9};
function setupWater() {
  if (!gl2 || reduced || !(gl.getExtension('EXT_color_buffer_float') || gl.getExtension('EXT_color_buffer_half_float'))) return;
  water.t.forEach(t => gl.deleteTexture(t)); water.f.forEach(f => gl.deleteFramebuffer(f));
  const a = innerWidth / innerHeight;
  water.w = Math.round(a > 1 ? 320 : 320 * a); water.h = Math.round(a > 1 ? 320 / a : 320);
  water.t = [mkTex(), mkTex()];
  water.f = water.t.map(t => {
    bind(0, t);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA16F, water.w, water.h, 0, gl.RGBA, gl.HALF_FLOAT, null);
    const f = gl.createFramebuffer();
    gl.bindFramebuffer(gl.FRAMEBUFFER, f);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t, 0);
    gl.clearColor(0, 0, 0, 1); gl.clear(gl.COLOR_BUFFER_BIT);
    return f;
  });
  water.on = gl.checkFramebufferStatus(gl.FRAMEBUFFER) === gl.FRAMEBUFFER_COMPLETE;
  gl.bindFramebuffer(gl.FRAMEBUFFER, null);
  water.calm = 9;
}
function waterStep(dt) {
  if (!water.on) return;
  water.acc = Math.min(water.acc + dt, 1 / 20);
  const n = Math.floor(water.acc * 120);
  if (!n) return; // 指针这点位移留到下一步一起算
  water.acc -= n / 120;
  const far = ptr.lx < 0 ? 0 : Math.hypot(ptr.x - ptr.lx, ptr.y - ptr.ly), moving = far > .5;
  water.calm = moving ? 0 : water.calm + dt;
  if (water.calm > 5) return; // 已经平静，不用再算
  const u = U.water, W = innerWidth, H = innerHeight;
  gl.useProgram(waterProg);
  gl.viewport(0, 0, water.w, water.h);
  gl.uniform2f(u.uCell, 1 / water.w, 1 / water.h);
  gl.uniform1f(u.uAsp, W / H);
  gl.uniform4f(u.uSeg, ptr.lx / W, 1 - ptr.ly / H, ptr.x / W, 1 - ptr.y / H);
  for (let i = 0; i < n; i++) {
    gl.uniform2f(u.uHit, i || !moving ? 0 : clamp(far / n * 120 / 2600, .03, .34), .0011);
    bind(UNITS.uW, water.t[water.i]);
    water.i ^= 1;
    gl.bindFramebuffer(gl.FRAMEBUFFER, water.f[water.i]);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  }
  gl.bindFramebuffer(gl.FRAMEBUFFER, null);
  if (ptr.lx >= 0) { ptr.lx = ptr.x; ptr.ly = ptr.y; }
}

/* ===== MP4 解析（只取 WebCodecs 需要的部分） ===== */
function parseMp4(buf) {
  const d = new DataView(buf), u32 = o => d.getUint32(o);
  const boxes = (a, b) => {
    const o = {};
    while (a + 8 <= b) {
      let n = u32(a), h = 8;
      const t = String.fromCharCode(d.getUint8(a + 4), d.getUint8(a + 5), d.getUint8(a + 6), d.getUint8(a + 7));
      if (n === 1) { n = u32(a + 8) * 4294967296 + u32(a + 12); h = 16; } else if (n === 0) n = b - a;
      if (n < h) break;
      if (!o[t]) o[t] = [a + h, a + n];
      a += n;
    }
    return o;
  };
  let r = [0, buf.byteLength];
  for (const t of ['moov', 'trak', 'mdia', 'minf', 'stbl']) r = boxes(...r)[t];
  const b = boxes(...r);
  const avc1 = boxes(b.stsd[0] + 8, b.stsd[1]).avc1, avcC = boxes(avc1[0] + 78, avc1[1]).avcC;
  const hex = o => d.getUint8(o).toString(16).padStart(2, '0');
  const n = u32(b.stsz[0] + 8), fixed = u32(b.stsz[0] + 4);
  const size = i => fixed || u32(b.stsz[0] + 12 + i * 4);
  const keys = new Set();
  for (let i = 0, k = u32(b.stss[0] + 4); i < k; i++) keys.add(u32(b.stss[0] + 8 + i * 4) - 1);
  const co = b.stco || b.co64, wide = !b.stco, chunks = u32(co[0] + 4), runs = u32(b.stsc[0] + 4);
  // 显示顺序：文件里按解码顺序存，ctts 记着每帧往后挪多少
  const tick = u32(b.stts[0] + 12), shift = [];
  if (b.ctts) for (let i = 0, k = u32(b.ctts[0] + 4); i < k; i++) for (let c = u32(b.ctts[0] + 8 + i * 8); c > 0; c--) shift.push(d.getInt32(b.ctts[0] + 12 + i * 8));
  const frames = [];
  for (let c = 0, run = 0; c < chunks; c++) {
    while (run + 1 < runs && u32(b.stsc[0] + 8 + (run + 1) * 12) <= c + 1) run++;
    let off = wide ? u32(co[0] + 8 + c * 8) * 4294967296 + u32(co[0] + 12 + c * 8) : u32(co[0] + 8 + c * 4);
    for (let k = u32(b.stsc[0] + 12 + run * 12); k > 0 && frames.length < n; k--) {
      const i = frames.length, end = off + size(i);
      // 看这一帧会不会被别的帧引用；没人引用的（补出来的中间帧）可以跳过不解
      let drop = false;
      for (let o = off; o + 4 < end; o += 4 + u32(o)) {
        const h = d.getUint8(o + 4), t = h & 31;
        if (t === 1 || t === 5) { drop = !(h & 96); break; }
      }
      frames.push({off, size: size(i), key: keys.has(i), drop, at: i + (shift[i] || 0) / tick});
      off = end;
    }
  }
  const first = Math.min(...frames.map(f => f.at));
  frames.forEach(f => { f.at = Math.round(f.at - first); });
  return {
    config: {codec: 'avc1.' + hex(avcC[0] + 1) + hex(avcC[0] + 2) + hex(avcC[0] + 3), codedWidth: d.getUint16(avc1[0] + 24), codedHeight: d.getUint16(avc1[0] + 26), description: new Uint8Array(buf, avcC[0], avcC[1] - avcC[0]), optimizeForLatency: true},
    frames
  };
}
const hasCodec = 'VideoDecoder' in window && 'EncodedVideoChunk' in window;
// 优先软件解码：硬件解码会和页面合成抢显卡，而且同时能留住的画面很少。返回 [配置, 能不能留住很多帧]
async function pickConfig(config) {
  const soft = {...config, hardwareAcceleration: 'prefer-software'};
  const ok = c => VideoDecoder.isConfigSupported(c).then(r => r.supported, () => false);
  if (await ok(soft)) return [soft, !/Android|iPhone|iPad|Version\/[\d.]+ .*Safari/.test(navigator.userAgent)];
  if (await ok(config)) return [config, false];
  throw new Error('不支持 ' + config.codec);
}
const chunk = (buf, f, at) => new EncodedVideoChunk({type: f.key ? 'key' : 'delta', timestamp: at, data: new Uint8Array(buf, f.off, f.size)});

/* ===== 首屏：待机循环 + 转头 ===== */
const idle = {v: null, w: 0, fresh: false};
const head = {t: [], ready: false};
async function openIdle(src) {
  const buf = await fetchBuf(src);
  const v = document.createElement('video');
  v.muted = v.loop = v.playsInline = true; v.preload = 'auto';
  v.src = URL.createObjectURL(new Blob([buf], {type: 'video/mp4'}));
  if (v.requestVideoFrameCallback) {
    const tick = () => { idle.fresh = true; v.requestVideoFrameCallback(tick); };
    v.requestVideoFrameCallback(tick);
  }
  idle.v = v;
  await v.play().catch(() => {});
}
async function openHead(c) {
  if (!hasCodec) return;
  const [buf, mask] = await Promise.all([fetchBuf(c.head), loadImg(c.mask)]);
  const m = parseMp4(buf), [config] = await pickConfig(m.config);
  const dec = new VideoDecoder({output: f => { head.t[f.timestamp] = upload(mkTex(), f); f.close(); }, error: e => console.warn('转头素材解码失败', e)});
  dec.configure(config);
  m.frames.forEach(f => dec.decode(chunk(buf, f, f.at)));
  await dec.flush();
  dec.close();
  texMask = upload(mkTex(), mask);
  head.ready = head.t.filter(Boolean).length === HEAD_N;
}

/* ===== 滚动视频 =====
   3 段视频（挥手、坐下、往上飘走）首尾相接，当成一条连续的时间线，单位是帧（48 帧/秒）。
   滚动给出目标帧，播放头 film.head 用弹簧追过去；画面总是取播放头前后两帧按小数融合。
   取帧用 WebCodecs 按组（横版 12 帧、竖版 8 帧）提前解码。滚得快时跳过没人引用的帧，更快时只解关键帧。
   滚动停在挥手、打字这两处时，播放头在最后一小段里来回走，人物一直是活的。
   不支持 WebCodecs 的浏览器退回 <video> 跳转。 */
const film = {clips: [], mode: '', soft: false, head: -1, vel: 0, dir: 1, total: 0, gops: new Map(), live: [], pool: [], busy: false, gen: 0, last: null, loading: false, to: 0, still: 0, loopT: 0};

// n 总帧数；pace 节奏：滚动每走 1/16 段对应到第几帧，按画面动作量算出，换素材后抄 build_film.py 打印的数字；
// loop 停在段尾时来回播放的帧数；rest 停在段首时来回播放的帧数。
// 只按动作量分配时，各小段的帧数相差 4–5 倍，同样的滚动有时是原速、有时快进八九倍。
// 所以实际的滚动距离七成按视频时间、三成按动作量分（TIME_W），快慢差降到 2 倍以内
const CLIPS = {
  seg1: {n: 383, pace: [0, 23, 35, 49, 85, 98, 110, 141, 161, 174, 186, 205, 254, 285, 309, 342, 382], loop: 96, key: true},
  seg2: {n: 479, pace: [0, 36, 54, 72, 90, 108, 130, 153, 174, 193, 216, 253, 297, 318, 336, 396, 478], loop: 90},
  seg3: {n: 633, pace: [0, 45, 68, 104, 138, 183, 233, 334, 409, 435, 457, 480, 503, 526, 549, 572, 632]},
  m1: {n: 383, pace: [0, 58, 89, 116, 137, 156, 173, 190, 209, 229, 247, 265, 283, 302, 321, 343, 382], loop: 50, rest: 28},
  m2: {n: 383, pace: [0, 33, 48, 62, 86, 101, 116, 134, 156, 170, 186, 201, 217, 246, 270, 315, 382], loop: 90},
  m3: {n: 573, pace: [0, 56, 100, 136, 191, 277, 347, 379, 400, 419, 437, 456, 475, 493, 512, 531, 572]}
};

const TIME_W = .7, RATE = FPS * 3.6;
// 每段的滚动进度 u（0–1）对应到帧：u 的分点按“时间 + 动作量”加权
function paceMap(c) {
  const k = c.pace.length - 1, w = [];
  for (let i = 0; i < k; i++) w.push((1 - TIME_W) / k + TIME_W * (c.pace[i + 1] - c.pace[i]) / (c.n - 1));
  const u = [0];
  w.forEach(x => u.push(u[u.length - 1] + x));
  return u.map(x => x / u[k]);
}
// 分点之间用单调三次曲线连起来：速度在分点处连续变化，不会一下变快一下变慢；也不会倒退
function paceSlopes(c) {
  const k = c.pace.length - 1, d = [];
  for (let i = 0; i < k; i++) d.push((c.pace[i + 1] - c.pace[i]) / (c.u[i + 1] - c.u[i]));
  return c.pace.map((_, i) => i === 0 ? d[0] : i === k ? d[k - 1] : 2 / (1 / d[i - 1] + 1 / d[i]));
}
function dropGop(id) {
  const g = film.gops.get(id);
  g.f.forEach(e => { if (!e) return; if (e.frame) e.frame.close(); if (e.tex) film.pool.push(e.tex); });
  film.live = film.live.filter(e => !g.f.includes(e));
  film.gops.delete(id);
}
function setupFilm() {
  film.gen++;
  film.clips.forEach(c => {
    if (c.ctl) c.ctl.abort();
    if (c.dec && c.dec.state !== 'closed') c.dec.close();
    if (c.video) { c.video.removeAttribute('src'); c.video.load(); }
    if (c.url) URL.revokeObjectURL(c.url);
  });
  [...film.gops.keys()].forEach(dropGop);
  film.pool.forEach(t => gl.deleteTexture(t));
  if (film.vtex) gl.deleteTexture(film.vtex);
  Object.assign(film, {clips: [], head: -1, vel: 0, total: 0, live: [], pool: [], busy: false, last: null, loading: false, vtex: null, vclip: null, loopT: 0});
  film.mode = hasCodec ? 'codec' : 'video';
  CHAR.clips.forEach(name => {
    const c = {...CLIPS[name], u: paceMap(CLIPS[name]), src: FILM + name + '.mp4' + VER, start: film.total, ready: false};
    c.m = paceSlopes(c);
    film.clips.push(c);
    film.total += CLIPS[name].n;
  });
}
const clipAt = f => film.clips.find(c => f < c.start + c.n) || film.clips[film.clips.length - 1];

// 先下载当前位置要用的那段，再依次下载其余的
async function loadClips(want) {
  if (film.loading) return;
  const next = !want.ready ? want : film.clips.find(c => !c.ready);
  if (!next) return;
  film.loading = true;
  const gen = film.gen;
  next.ctl = new AbortController();
  // 必须整段下载：Cloudflare Pages 不支持分段请求（Range）
  next.buf = await fetchBuf(next.src, next.ctl.signal).catch(() => null);
  if (gen !== film.gen) return;
  try {
    if (film.mode === 'codec') {
      if (!next.buf) throw new Error('下载失败');
      await openCodec(next, gen);
    }
  } catch (e) {
    if (gen !== film.gen) return;
    console.warn('改用普通视频', e);
    useVideoMode();
  }
  if (gen !== film.gen) return;
  if (film.mode === 'video') openVideo(next);
  film.loading = false;
}
async function openCodec(c, gen) {
  const m = parseMp4(c.buf);
  if (m.frames.length !== c.n) throw new Error('帧数不符 ' + c.src);
  const [config, soft] = await pickConfig(m.config);
  if (gen !== film.gen) return;
  film.soft = soft;
  c.frames = m.frames;
  c.dec = new VideoDecoder({
    output: f => { if (gen === film.gen) putFrame(f.timestamp, f); else f.close(); },
    error: e => { if (gen === film.gen) { console.warn('解码出错，改用普通视频', e); useVideoMode(); } }
  });
  c.dec.configure(config);
  const heads = c.frames.flatMap((f, i) => f.key ? [i] : []);
  c.groups = heads.map((h, i) => [h, heads[i + 1] || c.n]);
  c.ready = true;
}
function useVideoMode() {
  if (film.mode === 'video') return;
  film.mode = 'video';
  film.busy = false;
  film.clips.forEach(c => { if (c.dec && c.dec.state !== 'closed') c.dec.close(); c.dec = null; if (c.ready) openVideo(c); });
}
function groupOf(f) {
  const c = clipAt(f);
  if (!c.ready || !c.groups) return null;
  const i = f - c.start, g = c.groups.find(g => i < g[1]);
  return {c, id: c.start + g[0], from: g[0], to: g[1]};
}
// 解出来的画面：软件解码先留在内存里，要显示时再传显卡；硬件解码能留住的很少，马上传
function putFrame(i, f) {
  const q = groupOf(i), g = q && film.gops.get(q.id);
  if (!g || g.f[i - q.id]) { f.close(); return; }
  const e = g.f[i - q.id] = {i, frame: f, tex: null};
  if (!film.soft) { texOf(e); f.close(); e.frame = null; }
}
function texOf(e) {
  if (e.tex) return e.tex;
  if (film.soft && film.live.length >= 10) { // 显存里只留播放头附近的十来帧
    const far = film.live.filter(x => !film.last || (x !== film.last.a && x !== film.last.b)).reduce((m, x) => Math.abs(x.i - film.head) > Math.abs(m.i - film.head) ? x : m);
    film.pool.push(far.tex); far.tex = null;
    film.live.splice(film.live.indexOf(far), 1);
  }
  e.tex = upload(film.pool.pop() || mkTex(), e.frame);
  if (film.soft) film.live.push(e);
  return e.tex;
}
// 挑下一组要解码的：当前组优先，然后是播放方向上的后几组，最后留一组在身后
async function pump() {
  if (film.busy || film.mode !== 'codec') return;
  const h = clamp(Math.floor(film.head), 0, film.total - 1), want = [], v = Math.abs(film.vel);
  const level = v > 760 ? 0 : v > 130 ? 1 : 2, ahead = film.soft ? 4 : 2, cap = film.soft ? 8 : 5;
  const add = f => { if (f >= 0 && f < film.total) { const q = groupOf(f); if (q && !want.some(w => w.id === q.id)) want.push(q); } };
  // 沿播放方向一组一组往前走
  const walk = (dir, k) => { for (let f = h, q; k-- > 0 && (q = groupOf(f)); ) { f = dir > 0 ? q.c.start + q.to : q.id - 1; if (f < 0 || f >= film.total) break; add(f); } };
  add(h); add(h + 1); walk(film.dir, ahead); walk(-film.dir, 1);
  const job = want.find(q => { const g = film.gops.get(q.id); return !g || g.level < level; });
  if (!job) return;
  film.busy = true;
  const gen = film.gen;
  let g = film.gops.get(job.id);
  if (!g) {
    while (film.gops.size >= cap) {
      const out = [...film.gops.keys()].filter(id => !want.some(w => w.id === id) && !(film.last && film.last.g.includes(id)));
      if (!out.length) break;
      dropGop(out.reduce((m, id) => Math.abs(id - h) > Math.abs(m - h) ? id : m));
    }
    film.gops.set(job.id, g = {f: []});
  }
  g.level = level;
  try {
    for (let i = job.from; i < job.to; i++) {
      const f = job.c.frames[i];
      if (level === 0 ? f.key : level === 2 || !f.drop) job.c.dec.decode(chunk(job.c.buf, f, job.c.start + f.at));
    }
    await job.c.dec.flush();
  } catch (e) {
    if (gen === film.gen && film.mode === 'codec') { console.warn('解码出错，改用普通视频', e); useVideoMode(); }
    return;
  }
  if (gen !== film.gen) return;
  film.busy = false;
  pump();
}
function entryAt(i) {
  for (const [id, g] of film.gops) if (i >= id && g.f[i - id]) return [g.f[i - id], id];
  return null;
}
// 播放头两侧最近的两帧；缺帧时用更远的，一帧都没有就保持上一幅
function pickFrames() {
  const h = film.head, at = Math.floor(h);
  let lo, hi;
  for (let d = 0; d < 16 && !lo; d++) lo = entryAt(at - d);
  for (let d = 1; d < 16 && !hi; d++) hi = entryAt(at + d);
  if (!lo && !hi) return film.last;
  if (!lo || !hi) lo = hi = lo || hi;
  const gap = hi[0].i - lo[0].i;
  let m = gap ? (h - lo[0].i) / gap : 0;
  if (gap > 3) m = m < .5 ? 0 : 1;
  film.last = {a: lo[0], b: hi[0], g: [lo[1], hi[1]], m};
  texOf(lo[0]); texOf(hi[0]);
  return film.last;
}

/* 退路：<video> 跳转 */
function openVideo(c) {
  const v = c.video = document.createElement('video');
  v.muted = true; v.playsInline = true; v.preload = 'auto';
  const mark = () => { if (film.vclip === c) film.vdirty = true; };
  v.addEventListener('seeked', mark);
  v.addEventListener('loadeddata', mark);
  // 个别浏览器播不了 blob 视频：报错或 3 秒还读不出时长，就直接用网址
  const direct = () => { if (v.readyState > 0 || v.src !== c.url || film.mode !== 'video') return; v.src = c.src; prime(c); };
  if (c.buf) {
    c.url = URL.createObjectURL(new Blob([c.buf], {type: 'video/mp4'}));
    v.addEventListener('error', direct, {once: true});
    setTimeout(direct, 3000);
  }
  v.src = c.url || c.src;
  c.ready = true;
  prime(c);
}
// iOS Safari 可能要等用户触摸才解码视频：播放再暂停一下；没成功的，下次触摸再试
function prime(c) {
  if (c.video && !c.primed) c.video.play().then(() => { c.video.pause(); c.primed = true; }).catch(() => {});
}
addEventListener('touchstart', () => film.clips.forEach(prime), {passive: true});
// 有的浏览器报告“能播”，交出来的却是纯黑画面：查几个点，全黑就不用视频，一直显示静态图
function isBlank(tex, v) {
  const fb = gl.createFramebuffer(), px = new Uint8Array(4);
  let sum = 0;
  gl.bindFramebuffer(gl.FRAMEBUFFER, fb);
  gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex, 0);
  for (const [x, y] of [[.1, .3], [.3, .5], [.5, .2], [.7, .4], [.9, .3]]) {
    gl.readPixels(Math.floor(v.videoWidth * x), Math.floor(v.videoHeight * y), 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px);
    sum += px[0] + px[1] + px[2];
  }
  gl.bindFramebuffer(gl.FRAMEBUFFER, null);
  gl.deleteFramebuffer(fb);
  if (sum < 30) console.warn('视频画面是空的，改用静态图');
  return sum < 30;
}
function videoTex() {
  if (film.blank) return null;
  const c = clipAt(Math.round(film.head)), v = c.video;
  if (!v || v.readyState < 1) return film.vtex;
  const t = clamp((film.head - c.start + .5) / FPS, 0, v.duration - .015);
  if (film.vclip !== c) { film.vclip = c; film.vdirty = v.readyState >= 2 && Math.abs(v.currentTime - t) < .015; }
  if (!v.seeking && Math.abs(v.currentTime - t) > .015) v.currentTime = t;
  if (film.vdirty && v.readyState >= 2) { film.vtex = upload(film.vtex || mkTex(), v); film.vdirty = false; if (film.blank == null) film.blank = isBlank(film.vtex, v); }
  return film.vtex;
}

// 三段视频各自对应的滚动区间；区间之间停在上一段的末尾
function segRanges() {
  const {jTop, jLen, wTop, oTop, oLen, vh} = L;
  return [
    [jTop + jLen * .03, jTop + jLen * .44],
    [jTop + jLen * .7, wTop - vh * .02],
    [oTop - vh * .6, oTop + oLen * .95]
  ];
}
function filmTarget(y) {
  const R = segRanges();
  for (let i = R.length - 1; i >= 0; i--) if (y >= R[i][0]) {
    const c = film.clips[i], p = clamp((y - R[i][0]) / Math.max(1, R[i][1] - R[i][0]));
    let k = 0;
    while (k < c.u.length - 2 && p >= c.u[k + 1]) k++;
    const du = c.u[k + 1] - c.u[k], s = clamp((p - c.u[k]) / du), s2 = s * s, s3 = s2 * s;
    film.step = c.pace[k + 1] - c.pace[k];
    return c.start + (2 * s3 - 3 * s2 + 1) * c.pace[k] + (s3 - 2 * s2 + s) * du * c.m[k] + (-2 * s3 + 3 * s2) * c.pace[k + 1] + (s3 - s2) * du * c.m[k + 1];
  }
  film.step = 0;
  return 0;
}
// 推进播放头，返回这一帧该画的 {a, b, m, show}
function filmStep(y, dt) {
  let to = filmTarget(y);
  const want = clipAt(Math.floor(to));
  loadClips(want);
  if (film.head < 0) { if (!want.ready) return null; film.head = to; }
  film.still = Math.abs(to - film.to) < .01 ? film.still + dt : 0;
  film.to = to;
  // 停在挥手、打字处：来回播放。别处停下：轻轻落到整帧上，不停在两帧中间
  const end = want.start + want.n - 1, atEnd = want.loop && to > end - .5, atStart = want.rest && to < want.start + .5;
  if ((atEnd || atStart) && !reduced) {
    const n = atEnd ? want.loop : want.rest;
    if (film.loopT || Math.abs(film.head - to) < 2) film.loopT += dt;
    const k = n * (.5 - .5 * Math.cos(film.loopT * (atEnd ? 80 : 22) / n));
    to += atEnd ? -k : k;
  } else {
    film.loopT = 0;
  }
  // 停下来一会儿，播放头就在原地附近缓慢来回 1–2 帧，人物像在呼吸；一滚动马上收回
  // 首屏（播放头在开头十几帧里，画面是待机视频）不做，免得把视频帧叠到待机画面上
  const calm = !reduced && film.still > .5 && !(atEnd || atStart) && to > 16;
  film.calm = clamp((film.calm || 0) + (calm ? dt / 1.6 : -dt / .25));
  film.bt = (film.bt || 0) + dt;
  if (film.calm > 0) {
    const c = clipAt(Math.floor(to));
    // 每小段的画面动作量相同：帧数少的小段动作快，来回的帧数要少，看起来幅度才一样
    const amp = clamp((film.step || 20) * .08, .6, 2.4);
    to = clamp(to + film.calm * amp * (.75 * Math.sin(film.bt * 1.37) + .25 * Math.sin(film.bt * .53)), Math.max(c.start, 16), c.start + c.n - 1);
  }
  // 还没下载好的段先不进去，停在已有画面的边上
  const at = film.clips.indexOf(clipAt(Math.floor(film.head))), goal = film.clips.indexOf(want);
  for (let i = at; i !== goal; i += Math.sign(goal - at)) {
    const c = film.clips[i + Math.sign(goal - at)];
    if (!c.ready) { to = goal > at ? c.start - 1 : c.start + c.n; break; }
  }
  if (reduced) { film.head = to; film.vel = 0; }
  // 速度上限：落后 150 帧以内最快约原速的 3.6 倍，滚得再快也只是平滑地追，不会快进；
  // 落后越多追得越快（按落后量的平方），一下跳过整页（Home 键、拖滚动条）两三秒追上。damp 的上限参数基本就是最高速度（帧/秒）
  else {
    const gap = Math.abs(to - film.head), cap = RATE * Math.max(1, (gap / 150) ** 2);
    [film.head, film.vel] = damp(film.head, to, film.vel, finePointer ? .16 : .2, dt, cap);
  }
  if (Math.abs(to - film.head) < .01 && Math.abs(film.vel) < .5) { film.head = to; film.vel = 0; }
  film.head = clamp(film.head, 0, film.total - 1);
  if (Math.abs(film.vel) > 1) film.dir = Math.sign(film.vel);
  // 这一帧的墙面能不能用底图稳住：挥手段用首屏图，坐下段最后停稳后和飘走段用空墙
  const cut = film.clips[1].start + film.clips[1].n, p1 = film.clips[0].key && film.head < film.clips[0].n - 1;
  film.plate = p1 ? texBase : texPlate;
  film.key = p1 ? 1 : texPlate ? clamp((film.head - (cut - 100)) / 12) : 0;
  // 开头几帧和首屏融合，看不出接缝
  const show = ease(clamp(film.head / 12));
  if (film.mode === 'video') { const t = videoTex(); return t && {a: t, b: t, m: 0, show}; }
  pump();
  const p = pickFrames();
  return p && {a: p.a.tex, b: p.b.tex, m: p.m, show};
}

/* ===== 启动画面 ===== */
async function initActor() {
  const want = CHAR;
  const base = await loadImg(want.base);
  if (want !== CHAR) return;
  actor.aspect = base.naturalWidth / base.naturalHeight;
  if (gl) {
    try {
      if (!prog) {
        gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
        gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
        gl.enableVertexAttribArray(0);
        gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
        gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, gl.NONE);
        if (gl2) [waterProg, U.water] = program(WATER_FS);
        [prog, U.main] = program(FS);
        setupWater();
      }
      texBase = upload(texBase || mkTex(), base);
      setupFilm();
      texPlate = null;
      loadImg(want.plate).then(i => { if (want === CHAR) texPlate = upload(mkTex(), i); }).catch(() => {});
      actor.ready = true;
      return;
    } catch (e) { console.warn('WebGL 不可用，改用普通图片', e); gl = null; }
  }
  if (!fallbackImg) {
    fallbackImg = document.createElement('img');
    fallbackImg.alt = ''; fallbackImg.id = 'actor';
    cv.replaceWith(fallbackImg);
  }
  fallbackImg.src = base.src;
  fallbackImg.style.objectPosition = want.focus * 100 + '% 50%';
}

/* ===== 滚动与布局 ===== */
const journey = $('#journey'), works = $('#works'), outro = $('#contact');
const aboutP = $('#aboutPanel'), cue = $('#cue'), lookEl = $('#look');
// 标题拆成一行一行，从横线下面升起来
$$('[data-lines]').forEach(h => { h.innerHTML = h.innerHTML.split(/<br\s*\/?>/i).map(l => `<span class="ln"><span>${l.trim()}</span></span>`).join(''); });
const aboutLines = $$('.ln>span', aboutP), aboutItems = [$('.kicker', aboutP), ...tlItems, $('.interests', aboutP)];
const heroEls = $$('.hero>*,.hero-side,.hero-hint,.hero-foot');
let L = {};
function layout() {
  const vh = innerHeight;
  lastY = -1; lastOut = -1;
  L = {
    vw: innerWidth, vh,
    mobile: innerWidth <= 820,
    jTop: journey.offsetTop, jLen: journey.offsetHeight - vh,
    wTop: works.offsetTop, oTop: outro.offsetTop, oLen: outro.offsetHeight - vh
  };
}
function resize() {
  // 横竖屏切换时换一套素材
  const k = isPortrait() ? 'tall' : 'wide';
  if (k !== charKey) {
    charKey = k; CHAR = CHARS[k];
    initActor().then(openExtras).catch(e => console.warn('人物图片加载失败', e));
  }
  if (gl) {
    const dpr = Math.max(Math.min(devicePixelRatio || 1, 1.5, 2300 / innerWidth), Math.min(1, 2560 / innerWidth));
    cv.width = Math.round(innerWidth * dpr);
    cv.height = Math.round(innerHeight * dpr);
    if (prog) setupWater();
  }
  layout();
}

/* ===== 滚轮惯性和导航 =====
   鼠标滚轮一格跳 100 像素，这里改成弹簧滑过去。触控板本来就是连续的小步，不接管；手机用系统自己的惯性。 */
const glide = {on: false, to: 0, y: 0, v: 0, tween: null};
addEventListener('wheel', e => {
  if (reduced || !finePointer || e.ctrlKey || e.shiftKey || e.defaultPrevented || !detail.hidden) return;
  if (!vault.hidden) { e.preventDefault(); return; } // 作品弹层开着时，背后的页面不动
  const step = e.deltaY * (e.deltaMode === 1 ? 33 : e.deltaMode === 2 ? innerHeight : 1);
  if (!step) return;
  if (glide.tween) letGo();
  if (!glide.on && Math.abs(step) < 50) return;
  e.preventDefault();
  if (!glide.on) Object.assign(glide, {on: true, y: scrollY, to: scrollY, v: 0});
  glide.to = clamp(glide.to + step, 0, document.documentElement.scrollHeight - innerHeight);
}, {passive: false});
// 键盘、点按、触摸时马上让出控制权
function letGo() { glide.on = false; glide.tween = null; }
['keydown', 'pointerdown', 'touchstart'].forEach(t => addEventListener(t, letGo, {passive: true}));
function glideTo(to, done) {
  to = clamp(to, 0, document.documentElement.scrollHeight - innerHeight);
  if (reduced) { scrollTo(0, to); if (done) done(); return; }
  Object.assign(glide, {on: true, y: scrollY, to, v: 0, tween: {from: scrollY, t: 0, T: clamp(.7 + Math.abs(to - scrollY) / innerHeight * .28, .8, 2.4), done}});
}
function glideStep(dt) {
  if (!glide.on) return;
  if (Math.abs(scrollY - glide.y) > 4) { letGo(); return; } // 被拖动条等别的方式改了位置
  const w = glide.tween;
  if (w) {
    w.t = Math.min(1, w.t + dt / w.T);
    glide.y = mix(w.from, glide.to, w.t < .5 ? 4 * w.t ** 3 : 1 - (2 - 2 * w.t) ** 3 / 2);
    if (w.t === 1) letGo();
  } else {
    [glide.y, glide.v] = damp(glide.y, glide.to, glide.v, .2, dt);
    if (Math.abs(glide.to - glide.y) < .3 && Math.abs(glide.v) < 6) { glide.y = glide.to; glide.on = false; }
  }
  scrollTo(0, glide.y);
  if (w && w.t === 1 && w.done) w.done();
}
$$('a[href^="#"]').forEach(a => a.addEventListener('click', e => {
  const t = document.getElementById(a.hash.slice(1));
  if (!t || e.ctrlKey || e.metaKey) return;
  e.preventDefault();
  history.replaceState(null, '', a.hash);
  glideTo(t.getBoundingClientRect().top + scrollY);
}));

/* ===== 视线 ===== */
const gaze = {x: 0, y: 0, vx: 0, vy: 0}, pan = {x: 0, y: 0, vx: 0, vy: 0};
const DIRS = {n: 'UP', s: 'DOWN', e: 'RIGHT', w: 'LEFT'};
function lookText(x, y) {
  if (Math.hypot(x, y) < .28) return 'LOOKING AT YOU';
  const k = ['e', 'se', 's', 'sw', 'w', 'nw', 'n', 'ne'][(Math.round(Math.atan2(y, x) / (Math.PI / 4)) + 8) % 8];
  return 'LOOKING ' + k.split('').map(c => DIRS[c]).join(' ');
}

/* ===== 主循环 ===== */
const navLinks = $$('.nav nav a');
let last = performance.now(), lastLook = '', lastSec = '', born = 0, lastOut = -1, lastY = -1;
function frame(now) {
  requestAnimationFrame(frame);
  // 慢电脑一帧可能超过 50 毫秒：弹簧和惯性按真实时间走，不跟着变慢
  const dt = clamp((now - last) / 1000, 0, .2); last = now;
  glideStep(dt);
  const y = glide.on ? glide.y : scrollY, {vh} = L;
  const t = clamp((y - L.jTop) / Math.max(1, L.jLen)), jEnd = L.jTop + L.jLen;

  // 首屏文字：跟着滚动值往上走，每个元素错开一点
  const out = clamp(t / .17);
  if (out !== lastOut) {
    lastOut = out;
    heroEls.forEach((el, i) => {
      const r = span(i * .05, .6 + i * .05, out);
      el.style.opacity = 1 - r; el.style.translate = `0 ${-r * (60 + i * 14)}px`; el.style.visibility = r > .99 ? 'hidden' : '';
    });
    cue.style.opacity = 1 - span(0, .3, out);
  }
  // 履历：标题一行行升起，条目依次浮现
  const on = t > .2 && t < 1, moved = y !== lastY;
  lastY = y;
  if (moved) aboutP.style.visibility = on ? 'visible' : 'hidden';
  if (on && moved) {
    const gone = span(.92, 1, t);
    aboutP.style.opacity = 1 - gone;
    aboutP.style.translate = `0 ${(1 - span(.2, .42, t)) * 60 - gone * 70}px`;
    aboutLines.forEach((el, i) => { el.style.translate = `0 ${(1 - span(.21 + i * .025, .34 + i * .025, t)) * 108}%`; });
    aboutItems.forEach((el, i) => { const r = span(.24 + i * .025, .35 + i * .025, t); el.style.opacity = r; el.style.translate = `0 ${(1 - r) * 34}px`; });
  }

  // 导航
  const at = y < L.jTop + L.jLen * .24 ? 'hello' : y < jEnd + vh * .5 ? 'about' : y < L.oTop - vh * .4 ? 'works' : 'contact';
  if (at !== lastSec) { lastSec = at; navLinks.forEach(a => a.classList.toggle('on', a.dataset.sec === at)); }

  if (actor.ready && gl) draw(y, t, dt, now);
  if (y > jEnd && y < L.oTop) folderEyes();
}
function draw(y, t, dt, now) {
  const {vw, vh} = L, heroW = 1 - span(0, .07, t), sec = now / 1000;
  // 镜头：入场时从近处拉开，之后极慢地浮动，并随鼠标轻轻平移
  const intro = reduced ? 1 : born ? outExpo(clamp((now - born) / 2400)) : 0;
  // 镜头像手持一样极轻地呼吸、漂移，画面停着时也是活的
  const zoom = reduced ? 1 : (1.034 + Math.sin(sec * .83) * .0042 + Math.sin(sec * .31) * .0025) * mix(1.16, 1, intro);
  const driftX = reduced ? 0 : Math.sin(sec * .37) * 3.2 + Math.sin(sec * .17) * 2, driftY = reduced ? 0 : Math.cos(sec * .29) * 2.4;
  const h = Math.max(vh, vw / actor.aspect) * zoom, w = h * actor.aspect;
  const track = finePointer && ptr.has && !reduced;
  [pan.x, pan.vx] = damp(pan.x, track ? ptr.x / vw * 2 - 1 : 0, pan.vx, .7, dt);
  [pan.y, pan.vy] = damp(pan.y, track ? ptr.y / vh * 2 - 1 : 0, pan.vy, .7, dt);
  // 窗口比图窄很多时，把人物挪到中间
  const cx = w > vw * 1.1 && L.mobile ? vw * .5 - (CHAR.focus - .5) * w : vw * .5;
  const left = clamp(cx - w / 2 - pan.x * Math.min(w * .008, 14) + driftX, vw - w, 0);
  const top = clamp((vh - h) / 2 - pan.y * Math.min(h * .008, 9) + driftY, vh - h, 0);

  // 视线：鼠标两秒多不动，就转回来看着你
  let gx = 0, gy = 0;
  const hx = left + w * CHAR.face.x, hy = top + h * CHAR.face.y;
  if (finePointer) {
    if (ptr.has && now - ptr.moved < 2600) {
      gx = clamp((ptr.x - hx) / Math.max(ptr.x < hx ? hx * .75 : (vw - hx) * .8, 1), -1, 1);
      gy = clamp((ptr.y - hy) / (vh * .5), -1, 1);
    }
  } else if (!reduced) {
    gx = Math.sin(sec / 1.9) * Math.sin(sec / 3.1) * .9; gy = Math.sin(sec / 2.3) * .4;
  }
  gx *= heroW; gy *= heroW;
  if (reduced) { gaze.x = gx; gaze.y = gy; }
  else {
    const slow = gx || gy ? .24 : .42;
    [gaze.x, gaze.vx] = damp(gaze.x, gx, gaze.vx, slow, dt, 5);
    [gaze.y, gaze.vy] = damp(gaze.y, gy, gaze.vy, slow, dt, 5);
  }
  const lt = lookText(gaze.x, gaze.y);
  if (lt !== lastLook) { lookEl.textContent = lt; lastLook = lt; }

  const fr = filmStep(y, dt), show = fr ? fr.show : 0;

  // 待机循环：只在首屏播放
  const v = CHAR.idle ? idle.v : null;
  if (v) {
    if (show < 1 && v.paused) v.play().catch(() => {});
    else if (show >= 1 && !v.paused) v.pause();
    if (show < 1 && v.readyState >= 2 && (idle.fresh || !v.requestVideoFrameCallback)) { texIdle = upload(texIdle || mkTex(), v); idle.fresh = false; }
  }
  idle.w = v && texIdle ? Math.min(1, idle.w + dt / .5) : 0;
  // 正对镜头时用待机画面（会眨眼、呼吸），一转头就换成转头素材
  const turn = head.ready && CHAR.head, yaw = clamp(gaze.x, -1, 1), hf = (yaw * .5 + .5) * (HEAD_N - 1), hi = Math.min(Math.floor(hf), HEAD_N - 2);

  waterStep(dt);
  gl.useProgram(prog);
  gl.viewport(0, 0, cv.width, cv.height);
  const u = U.main, sx = cv.width / vw;
  bind(UNITS.uA, texBase);
  bind(UNITS.uI, texIdle || texBase);
  bind(UNITS.uH1, turn ? head.t[hi] : texBase);
  bind(UNITS.uH2, turn ? head.t[hi + 1] : texBase);
  bind(UNITS.uM, texMask || texBase);
  bind(UNITS.uVA, fr ? fr.a : texBase);
  bind(UNITS.uVB, fr ? fr.b : texBase);
  bind(UNITS.uW, water.on ? water.t[water.i] : texBase);
  bind(UNITS.uP, film.plate || texBase);
  gl.uniform1f(u.uKey, film.plate ? film.key : 0);
  gl.uniform4f(u.uRect, left * sx, top * sx, w * sx, h * sx);
  gl.uniform2f(u.uRes, cv.width, cv.height);
  gl.uniform2f(u.uFace, CHAR.face.x, CHAR.face.y);
  gl.uniform4f(u.uBox, HEAD_BOX[0] / 1920, HEAD_BOX[1] / 1080, HEAD_BOX[2] / 1920, HEAD_BOX[3] / 1080);
  gl.uniform1f(u.uIw, idle.w);
  gl.uniform1f(u.uHm, hf - hi);
  gl.uniform1f(u.uHw, turn ? span(.015, .09, Math.abs(yaw)) : 0);
  gl.uniform1f(u.uPitch, turn ? gaze.y : 0);
  gl.uniform1f(u.uV, show);
  gl.uniform1f(u.uVm, fr ? fr.m : 0);
  gl.uniform1f(u.uTime, sec);
  gl.uniform1f(u.uGrain, .036);
  gl.uniform1f(u.uDust, reduced ? 0 : intro);
  gl.uniform1f(u.uLight, reduced ? 0 : Math.sin(sec * .55) * .011 + Math.sin(sec * 1.3) * .004);
  gl.uniform2f(u.uPan, pan.x * 40 * sx, -pan.y * 30 * sx);
  gl.uniform1f(u.uWater, water.on && water.calm < 5 ? 1 : 0);
  gl.uniform2f(u.uCell, 1 / Math.max(1, water.w), 1 / Math.max(1, water.h));
  gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
}

/* ===== 文件夹的眼睛 ===== */
const pupils = $$('.f-eyes b');
function folderEyes() {
  pupils.forEach(p => {
    const r = p.parentElement.getBoundingClientRect();
    if (r.bottom < 0 || r.top > innerHeight) return;
    const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
    const a = Math.atan2(ptr.y - cy, ptr.x - cx), d = Math.min(7, Math.hypot(ptr.x - cx, ptr.y - cy) / 20);
    p.style.transform = `translate(${Math.cos(a) * d}px,${Math.sin(a) * d}px)`;
  });
}

/* ===== 作品文件夹 ===== */
const vault = $('#vault'), catsEl = $('#cats'), deck = $('#deck'), track = $('#deckTrack');
const folderBtn = $('#folder'), backBtn = $('#vaultBack'), vTitle = $('#vaultTitle');
const detail = $('#detail');
let active = 0, wcards = [];

function coverHTML(wk) {
  if (wk.cover) return `<img class="cv" src="${img(wk.cover)}" alt="" loading="lazy">`;
  if (wk.term) return TERM;
  return `<img src="${img(wk.imgs[0])}" alt="" loading="lazy">`;
}
function renderCats() {
  catsEl.innerHTML = CATS.map((c, i) => {
    const n = WORKS.filter(w => w.cat === c.id).length;
    return `<button class="cat" type="button" data-cat="${c.id}" style="--c:${c.c};--r:${(i - 1) * 5}deg">
      <div class="img"><img src="${img(c.cover)}" alt=""></div>
      <span class="tag">${esc(c.en)}</span><h3>${esc(c.name)}</h3><p>${esc(c.desc)}</p><small>${n} 个作品 · 点开看看</small></button>`;
  }).join('');
}
function fromFolder(el) {
  const f = folderBtn.getBoundingClientRect(), r = el.getBoundingClientRect();
  return `translate(${f.left + f.width / 2 - (r.left + r.width / 2)}px,${f.top + f.height / 2 - (r.top + r.height / 2)}px) scale(.16)`;
}
function openVault() {
  if (!vault.hidden) return;
  document.body.classList.add('vault-open');
  vault.hidden = false;
  showCats(true);
  addEventListener('keydown', onKey);
}
function showCats(fromF) {
  deck.hidden = true; catsEl.hidden = false; backBtn.hidden = true;
  vTitle.textContent = 'A FOLDER FULL OF IDEAS.';
  renderCats();
  const cards = $$('.cat', catsEl);
  cards.forEach((c, i) => {
    c.addEventListener('click', () => showDeck(c.dataset.cat));
    if (fromF && !reduced) { c.style.transition = 'none'; c.style.transform = fromFolder(c); }
  });
  vault.classList.remove('show');
  void vault.offsetWidth;
  cards.forEach((c, i) => {
    c.style.transition = '';
    c.style.transitionDelay = (i * 70) + 'ms';
    c.style.transform = `rotate(${(i - 1) * 5}deg) translateY(${i === 1 ? -14 : 0}px)`;
  });
  vault.classList.add('show');
  setTimeout(() => cards.forEach(c => c.style.transitionDelay = ''), 700);
  cards[0] && cards[0].focus({preventScroll: true});
}
function closeVault() {
  if (vault.hidden) return;
  const cards = $$('.cat', catsEl);
  if (!catsEl.hidden && !reduced) cards.forEach(c => { c.style.transform = fromFolder(c); c.style.opacity = 0; });
  removeEventListener('keydown', onKey);
  setTimeout(() => {
    vault.hidden = true; vault.classList.remove('show');
    document.body.classList.remove('vault-open');
    folderBtn.focus({preventScroll: true});
  }, reduced ? 0 : 380);
}
function showDeck(catId) {
  catsEl.hidden = true; deck.hidden = false; backBtn.hidden = false;
  const c = CATMAP[catId];
  vTitle.textContent = c.en + '.';
  active = Math.max(0, WORKS.findIndex(w => w.cat === catId));
  track.innerHTML = WORKS.map((w, i) => `<button class="wcard" type="button" data-i="${i}">
    <div class="img">${coverHTML(w)}</div>
    <div class="meta"><h3>${esc(w.title)}</h3><span>${esc(CATMAP[w.cat].name)} · ${esc(w.year)}</span></div>
    <p>${esc(w.sub)}</p><span class="open">查看详情 →</span></button>`).join('');
  wcards = $$('.wcard', track);
  wcards.forEach(c => c.addEventListener('click', () => {
    const i = +c.dataset.i;
    if (i === active) openDetail(i); else { active = i; placeDeck(); }
  }));
  placeDeck();
  backBtn.focus({preventScroll: true});
}
function placeDeck() {
  const m = L.mobile;
  wcards.forEach((c, i) => {
    const o = i - active, a = Math.abs(o);
    c.style.transform = `translate(-50%,-50%) translateX(${o * (m ? 70 : 36)}%) translateZ(${-a * 170}px) rotateY(${-o * 9}deg) rotate(${o * 2}deg) scale(${1 - a * .06})`;
    c.style.opacity = a > 2 ? 0 : 1 - a * .22;
    c.style.zIndex = 10 - a;
    c.style.filter = a ? 'brightness(.8)' : 'none';
    c.tabIndex = a ? -1 : 0;
    c.setAttribute('aria-hidden', a ? 'true' : 'false');
  });
  $('#deckCount').textContent = `${active + 1} / ${WORKS.length}`;
  vTitle.textContent = CATMAP[WORKS[active].cat].en + '.';
}
const go = d => { active = (active + d + WORKS.length) % WORKS.length; placeDeck(); };
$('#prev').addEventListener('click', () => go(-1));
$('#next').addEventListener('click', () => go(1));
let sx0 = null;
track.addEventListener('pointerdown', e => { sx0 = e.clientX; });
track.addEventListener('pointerup', e => { if (sx0 !== null && Math.abs(e.clientX - sx0) > 50) go(e.clientX < sx0 ? 1 : -1); sx0 = null; });

function openDetail(i) {
  const w = WORKS[i], c = CATMAP[w.cat];
  const main = $('#dMain'), thumbs = $('#dThumbs');
  const show = k => { main.innerHTML = `<img src="${img(k)}" alt="${esc(w.title)} 截图">`; $$('button', thumbs).forEach(b => b.classList.toggle('on', b.dataset.k === k)); };
  if (w.term) { main.innerHTML = TERM; thumbs.innerHTML = ''; }
  else {
    thumbs.innerHTML = w.imgs.length > 1 ? w.imgs.map(k => `<button type="button" data-k="${k}" aria-label="切换图片"><img src="${img(k)}" alt=""></button>`).join('') : '';
    $$('button', thumbs).forEach(b => b.addEventListener('click', () => show(b.dataset.k)));
    show(w.imgs[0]);
  }
  $('#dText').innerHTML = `<span class="tag" style="--c:${c.c}">${esc(c.name)}</span>
    <h3 id="dTitle">${esc(w.title)}</h3><p class="sub">${esc(w.sub)} · ${esc(w.year)}</p>
    <p class="role">${esc(w.role)}</p><p>${esc(w.intro)}</p>
    ${w.nums ? `<div class="nums">${w.nums.map(n => `<div><b>${esc(n.b)}</b><span>${esc(n.s)}</span></div>`).join('')}</div>` : ''}
    <ul>${w.points.map(p => `<li>${esc(p)}</li>`).join('')}</ul>
    ${w.note ? `<p class="note">${esc(w.note)}</p>` : ''}
    ${w.link ? `<a class="go" href="${esc(w.link.href)}" target="_blank" rel="noopener">${esc(w.link.label)} ↗</a>` : ''}`;
  detail.hidden = false;
  $('#dClose').focus({preventScroll: true});
}
function closeDetail() { detail.hidden = true; wcards[active] && wcards[active].focus({preventScroll: true}); }

function onKey(e) {
  if (e.key === 'Escape') { e.preventDefault(); if (!detail.hidden) closeDetail(); else closeVault(); return; }
  if (detail.hidden && !deck.hidden) {
    if (e.key === 'ArrowLeft') go(-1);
    if (e.key === 'ArrowRight') go(1);
  }
}
folderBtn.addEventListener('click', openVault);
$('#vaultClose').addEventListener('click', closeVault);
backBtn.addEventListener('click', () => showCats(false));
$('#dClose').addEventListener('click', closeDetail);
detail.addEventListener('click', e => { if (e.target === detail) closeDetail(); });
vault.addEventListener('click', e => { if (e.target === vault || e.target === catsEl) closeVault(); });
$('#openWorks').addEventListener('click', () => {
  glideTo(works.offsetTop, openVault);
});

/* ===== 板块标题入场 ===== */
const seen = new IntersectionObserver(es => es.forEach(e => e.target.classList.toggle('in', e.isIntersecting || e.boundingClientRect.top < 0)), {threshold: .25});
$$('.rise').forEach(el => seen.observe(el));

/* ===== 加载页和启动 ===== */
const loader = $('#loader'), count = $('#count');
function openExtras() {
  if (!gl || reduced || !CHAR.idle) return Promise.resolve();
  return Promise.all([
    idle.v ? 0 : openIdle(CHAR.idle).catch(e => console.warn('待机素材加载失败', e)),
    head.ready ? 0 : openHead(CHAR).catch(e => console.warn('转头素材加载失败', e))
  ]);
}
// 预热：显卡第一次画渐变、圆角阴影要现场编译，会卡 0.1–0.2 秒。加载页期间先把文件夹和卡片透明地画一遍
function warmUp() {
  const box = document.createElement('div');
  box.className = 'warm vault show'; box.inert = true; box.setAttribute('aria-hidden', 'true');
  renderCats();
  box.append(works.cloneNode(true), $('.outro-copy').cloneNode(true), catsEl.cloneNode(true));
  $$('[id]', box).forEach(e => e.removeAttribute('id'));
  $$('.rise', box).forEach(e => e.classList.add('in'));
  document.body.append(box);
  return box;
}
async function start() {
  if (CHAR.idle && !reduced) progress[CHAR.idle] = progress[CHAR.head] = 0;
  const t0 = performance.now(), wait = ms => new Promise(r => setTimeout(r, ms));
  let shown = 0, done = false, raf = 0;
  (function tick() {
    const p = Object.values(progress), real = p.length ? p.reduce((a, b) => a + b, 0) / p.length : actor.ready ? 1 : .3;
    shown += ((done ? 1 : Math.min(real, .96)) - shown) * .14;
    count.textContent = Math.round(shown * 100);
    loader.style.setProperty('--p', shown);
    raf = requestAnimationFrame(tick);
  })();
  const warm = warmUp();
  resize();
  await initActor().catch(e => console.warn('人物图片加载失败', e));
  requestAnimationFrame(frame);
  // 待机、转头素材和字体就绪再开场；网慢时最多等 6 秒，其余的边看边加载
  await Promise.race([Promise.all([openExtras(), document.fonts ? document.fonts.ready : 0]), wait(6000)]);
  done = true;
  if (!reduced) await wait(Math.max(350, 900 - (performance.now() - t0)));
  cancelAnimationFrame(raf);
  count.textContent = 100;
  layout();
  born = performance.now();
  document.body.classList.add('ready');
  warm.remove();
  setTimeout(() => loader.remove(), 1300);
}
addEventListener('resize', resize);
addEventListener('load', layout);
if (/[?&]debug\b/.test(location.search)) window.__site = {film, glide, get L() { return L; }};
start();
}
