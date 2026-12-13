{
'use strict';
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const mix = (a, b, t) => a + (b - a) * t;
const ease = t => t * t * (3 - 2 * t);
const span = (a, b, t) => ease(clamp((t - a) / (b - a)));
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = matchMedia('(hover: hover) and (pointer: fine)').matches;
const A = 'assets/';
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

/* ===== 人物素材配置 ===== */
// gaze：9 张追视帧（c 正面 + 8 方向），和 base 同尺寸；null 时用“假转头”变形代替。
// fullFrame：true 表示图里带墙面背景，整幅铺满屏幕；false 表示抠好的透明人物。
// face：图里脸的位置（相对图片宽高），给假转头用；focus：手机竖屏时尽量放在画面中间的横向位置。
const CHARS = {
    final: {label: '定稿 · 追视 + 视频', base: A + 'final.webp', gaze: Object.fromEntries('c n ne e se s sw w nw'.split(' ').map(k => [k, A + 'gaze/' + k + '.webp'])), videos: ['seg1_intro', 'seg2_sit', 'seg3_outro'].map(n => A + 'video/' + n + '.mp4'), fullFrame: true, face: {x: .64, y: .43, rx: .13, ry: .29}, focus: .64,
      // 手机竖屏（宽 ≤ 820 且竖着拿）换成竖版素材：9:16 静帧 + 3 段竖版视频，不做追视
      portrait: {base: A + 'mobile/m_master.webp', gaze: null, noWarp: true, videos: ['m_seg1_intro', 'm_seg2_sit', 'm_seg3_outro'].map(n => A + 'video/' + n + '.mp4'), focus: .5}}
  };
const charKey = 'final';
const isPortrait = () => innerWidth <= 820 && innerHeight > innerWidth;
const resolveChar = k => CHARS[k].portrait && isPortrait() ? {...CHARS[k], ...CHARS[k].portrait, isPortrait: true} : CHARS[k];
let CHARACTER = resolveChar(charKey);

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
const ptr = {x: innerWidth * .5, y: innerHeight * .4, has: false, lx: 0, ly: 0, moved: 0};
addEventListener('pointermove', e => {
  ptr.x = e.clientX; ptr.y = e.clientY; ptr.has = true; ptr.moved = performance.now();
}, {passive: true});

/* ===== 人物渲染（WebGL：贴图 + 假转头 + 液态波纹） ===== */
const cv = $('#actor');
let gl = null;
try { gl = cv.getContext('webgl', {alpha: true, premultipliedAlpha: true, antialias: false}); } catch (e) { gl = null; }
const actor = {aspect: 1199 / 1312, ready: false};
const trail = document.createElement('canvas');
const tctx = trail.getContext('2d');
let fallbackImg = null;

const VS = 'attribute vec2 p;varying vec2 v;void main(){v=p*.5+.5;gl_Position=vec4(p,0.,1.);}';
const FS = `precision highp float;
varying vec2 v;
uniform sampler2D uA,uB,uT;
uniform float uMix,uWarp,uTime,uFx,uAlpha,uRot,uFeather;
uniform vec4 uRect;uniform vec2 uGaze,uRes;uniform vec4 uFace;
vec4 ch(vec2 s){
  vec2 p=s*uRes;vec2 c=uRect.xy+uRect.zw*.5;
  float cs=cos(uRot),sn=sin(uRot);p-=c;p=vec2(cs*p.x+sn*p.y,-sn*p.x+cs*p.y);p+=c;
  vec2 t=(p-uRect.xy)/uRect.zw;
  if(t.x<0.||t.y<0.||t.x>1.||t.y>1.)return vec4(0.);
  vec2 d=(t-uFace.xy)/uFace.zw;float r=dot(d,d);
  float w=uWarp*max(0.,1.-r);w*=w*(3.-2.*w);
  t-=uGaze*vec2(.05,.035)*w;
  t.x+=uGaze.x*uGaze.y*.012*w*d.y;
  float e=mix(1.,smoothstep(0.,.14,t.y),uFeather);
  return mix(texture2D(uA,t),texture2D(uB,t),uMix)*e;
}
void main(){
  vec2 s=vec2(v.x,1.-v.y);
  vec4 tr=texture2D(uT,s);
  float k=smoothstep(.06,.75,tr.b)*uFx;
  vec2 dir=(tr.rg-.5)*2.;
  vec2 off=dir*k*.03+vec2(sin(s.y*38.+uTime*2.4),cos(s.x*34.-uTime*2.1))*k*.006;
  vec4 g=ch(s-off);
  vec4 c=vec4(ch(s-off*1.22).r,g.g,ch(s-off*.78).b,g.a);
  vec3 iri=.5+.5*cos(6.2831*(k*1.3+vec3(0.,.33,.67))+uTime*.8);
  c.rgb=mix(c.rgb,iri*c.a,k*.32);
  gl_FragColor=c*uAlpha;
}`;
let prog, loc = {}, texA, texB, texT, curKey = 'c', prevKey = 'c', mixT = 1;
const gazeTex = {};
// 滚动驱动视频：3 段（首页→介绍、介绍→坐下、作品→结尾跌落），按滚动位置逐帧定位
const vids = {list: [], tex: null, cur: -1, want: -1, wantT: 0, shown: -1, dirty: false};
function setupVideos() {
  vids.list.forEach(v => {
    if (v.ctl) v.ctl.abort();
    v.removeAttribute('src'); v.load();
    if (v.blobUrl) URL.revokeObjectURL(v.blobUrl);
  });
  vids.list = []; vids.cur = vids.want = vids.shown = -1;
  if (vids.tex) { gl.deleteTexture(vids.tex); vids.tex = null; }
  document.body.classList.toggle('has-video', !!CHARACTER.videos);
  if (!CHARACTER.videos || !gl) return;
  // 按需加载：先只加载第 1 段；前一段缓冲完或滚动接近时再加载下一段（见 videoWarm）
  vids.list = CHARACTER.videos.map((src, i) => {
    const v = document.createElement('video');
    v.muted = true; v.playsInline = true; v.preload = 'auto'; v.dataset.src = src;
    v.addEventListener('seeked', () => { if (i === vids.want) vids.dirty = true; });
    v.addEventListener('loadeddata', () => { if (i === vids.want) vids.dirty = true; });
    return v;
  });
  vidStart(vids.list[0]);
}
// iOS Safari 可能要等用户触摸才解码视频：播放再暂停一下；没成功的，下次触摸再试
function vidPrime(v) {
  if (v.src && !v.primed) v.play().then(() => { v.pause(); v.primed = true; }).catch(() => {});
}
addEventListener('touchstart', () => vids.list.forEach(vidPrime), {passive: true});
// 整段下载成 blob 再播放。Cloudflare Pages 不支持分段请求（Range），
// 直接用网址时没缓存的视频一跳转就回到第 0 秒，滚动动画会停住不动。
async function vidStart(v) {
  if (v.ctl) return;
  v.ctl = new AbortController();
  let url = v.dataset.src;
  try {
    const res = await fetch(url, {signal: v.ctl.signal});
    if (!res.ok) throw new Error('HTTP ' + res.status);
    const blob = await res.blob();
    if (v.ctl.signal.aborted) return;
    url = v.blobUrl = URL.createObjectURL(blob);
  } catch (e) {
    if (v.ctl.signal.aborted) return; // 横竖屏切换，这段不要了
    // 下载失败或用 file:// 打开：退回直接用网址
  }
  if (v.blobUrl) {
    // 个别浏览器播不了 blob 视频：报错或 3 秒还读不出时长，就退回直接用网址
    const direct = () => {
      if (v.readyState > 0 || v.ctl.signal.aborted || v.src !== v.blobUrl) return;
      v.src = v.dataset.src;
      vidPrime(v);
    };
    v.addEventListener('error', direct, {once: true});
    setTimeout(direct, 3000);
  }
  v.src = url;
  vidPrime(v);
}
function segRanges() {
  const {jTop, jLen, wTop, oTop, oLen, vh} = L;
  return [
    [jTop + jLen * .13, jTop + jLen * .42],
    [jTop + jLen * .62, wTop - vh * .1],
    [oTop - vh * .55, oTop + oLen * .85]
  ];
}
function videoWarm(y) {
  const segs = segRanges();
  vids.list.forEach((v, i) => {
    if (v.ctl || !i) return;
    const prev = vids.list[i - 1];
    if (y > segs[i][0] - L.vh * 2.5 || (prev.src && prev.readyState >= 4)) vidStart(v);
  });
}
function videoAt(y) {
  // 返回 [段号, 进度]；-1 表示还在首屏追视
  const segs = segRanges();
  if (y < segs[0][0]) return [-1, 0];
  for (let i = segs.length - 1; i >= 0; i--) {
    if (y >= segs[i][0]) return [i, clamp((y - segs[i][0]) / Math.max(1, segs[i][1] - segs[i][0]))];
  }
  return [0, 0];
}
function videoStep(y) {
  if (!vids.list.length) return false;
  videoWarm(y);
  const [i, p] = videoAt(y);
  if (i < 0) return false;
  const v = vids.list[i];
  vidStart(v);
  if (v.readyState < 1) return vids.shown >= 0;
  const t = Math.min(v.duration - .05, p * v.duration);
  if (vids.want !== i || Math.abs(vids.wantT - t) > .02) {
    vids.want = i; vids.wantT = t;
    if (!v.seeking && Math.abs(v.currentTime - t) > .02) v.currentTime = t;
    else if (v.readyState >= 2 && Math.abs(v.currentTime - t) <= .02) vids.dirty = true;
  } else if (!v.seeking && Math.abs(v.currentTime - t) > .02) v.currentTime = t;
  if (vids.dirty && v.readyState >= 2) {
    gl.activeTexture(gl.TEXTURE3);
    if (!vids.tex) vids.tex = mkTex(v, true);
    else { gl.bindTexture(gl.TEXTURE_2D, vids.tex); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, v); }
    vids.dirty = false; vids.shown = i;
  }
  return vids.shown >= 0;
}

function mkTex(src, premult) {
  const t = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, t);
  gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, premult);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, src);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  return t;
}
function loadImg(src) {
  return new Promise((ok, no) => { const i = new Image(); i.decoding = 'async'; i.onload = () => ok(i); i.onerror = no; i.src = src; });
}
function initGL() {
  const sh = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s)); return s; };
  prog = gl.createProgram();
  gl.attachShader(prog, sh(gl.VERTEX_SHADER, VS));
  gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FS));
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw new Error('link');
  gl.useProgram(prog);
  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  const pl = gl.getAttribLocation(prog, 'p');
  gl.enableVertexAttribArray(pl);
  gl.vertexAttribPointer(pl, 2, gl.FLOAT, false, 0, 0);
  ['uA', 'uB', 'uT', 'uMix', 'uWarp', 'uTime', 'uFx', 'uAlpha', 'uRot', 'uRect', 'uGaze', 'uRes', 'uFace', 'uFeather'].forEach(n => loc[n] = gl.getUniformLocation(prog, n));
  gl.uniform1i(loc.uA, 0); gl.uniform1i(loc.uB, 1); gl.uniform1i(loc.uT, 2);
  gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
}
async function initActor() {
  const base = await loadImg(CHARACTER.base);
  actor.aspect = base.naturalWidth / base.naturalHeight;
  if (gl) {
    try {
      if (!prog) initGL();
      gl.activeTexture(gl.TEXTURE0);
      const old = texA;
      texA = mkTex(base, true);
      if (old) gl.deleteTexture(old);
      for (const k in gazeTex) { gl.deleteTexture(gazeTex[k]); delete gazeTex[k]; }
      curKey = prevKey = 'c';
      setupVideos();
      if (CHARACTER.gaze) {
        const want = CHARACTER;
        for (const [k, src] of Object.entries(CHARACTER.gaze)) {
          if (src) loadImg(src).then(i => { if (want !== CHARACTER) return; gl.activeTexture(gl.TEXTURE3); gazeTex[k] = mkTex(i, true); }).catch(() => {});
        }
      }
      actor.ready = true;
      return;
    } catch (e) { console.warn('WebGL 不可用，改用普通图片', e); gl = null; }
  }
  if (fallbackImg) { fallbackImg.src = base.src; actor.ready = true; return; }
  fallbackImg = base;
  base.alt = '';
  base.style.cssText = 'position:fixed;left:0;top:0;z-index:1;pointer-events:none;transform-origin:0 0;will-change:transform';
  document.body.insertBefore(base, cv);
  cv.remove();
  actor.ready = true;
}
document.body.classList.toggle('full-frame', CHARACTER.fullFrame);

function resize() {
  // 横竖屏切换时换一套素材
  if (!!CHARACTER.isPortrait !== !!(CHARS[charKey].portrait && isPortrait())) {
    CHARACTER = resolveChar(charKey);
    initActor().catch(e => console.warn('人物图片加载失败', e));
  }
  const dpr = Math.min(devicePixelRatio || 1, 2);
  if (gl) {
    cv.width = Math.round(innerWidth * dpr);
    cv.height = Math.round(innerHeight * dpr);
    gl.viewport(0, 0, cv.width, cv.height);
  }
  trail.width = 200;
  trail.height = Math.max(60, Math.round(200 * innerHeight / innerWidth));
  tctx.fillStyle = 'rgb(128,128,0)';
  tctx.fillRect(0, 0, trail.width, trail.height);
  layout();
}

function stamp(x0, y0, x1, y1) {
  const sx = trail.width / innerWidth, sy = trail.height / innerHeight;
  const dx = x1 - x0, dy = y1 - y0, len = Math.hypot(dx, dy);
  if (len < .5) return;
  const steps = Math.min(12, Math.ceil(len / 14));
  const vx = clamp(dx / 40, -1, 1), vy = clamp(dy / 40, -1, 1);
  const str = clamp(len / 60, .25, 1);
  const r = 15;
  for (let i = 1; i <= steps; i++) {
    const x = (x0 + dx * i / steps) * sx, y = (y0 + dy * i / steps) * sy;
    const g = tctx.createRadialGradient(x, y, 0, x, y, r);
    const cr = (128 + vx * 120) | 0, cg = (128 + vy * 120) | 0, cb = (255 * str) | 0;
    g.addColorStop(0, `rgba(${cr},${cg},${cb},.5)`);
    g.addColorStop(1, `rgba(${cr},${cg},${cb},0)`);
    tctx.fillStyle = g;
    tctx.fillRect(x - r, y - r, r * 2, r * 2);
  }
}

/* ===== 滚动与布局 ===== */
const journey = $('#journey'), works = $('#works'), outro = $('#contact');
const heroEls = ['.hero', '.hero-side', '.hero-hint', '.hero-foot'].map(s => $(s)).filter(Boolean);
const aboutP = $('#aboutPanel'), cue = $('#cue'), lookEl = $('#look');
let L = {};
function layout() {
  const vh = innerHeight;
  L = {
    vw: innerWidth, vh,
    mobile: innerWidth <= 820,
    jTop: journey.offsetTop, jLen: journey.offsetHeight - vh,
    wTop: works.offsetTop, oTop: outro.offsetTop, oLen: outro.offsetHeight - vh
  };
}
function poses() {
  const {vw, vh, mobile} = L;
  if (CHARACTER.fullFrame) {
    const cover = Math.max(vh, vw / actor.aspect), W = cover * actor.aspect;
    const fx = clamp(vw * .5 - (CHARACTER.focus - .5) * W, vw - W / 2, W / 2);
    const cx = mobile ? fx : vw * .5;
    if (CHARACTER.videos) {
      const p = {cx, h: cover, by: vh * .5 + cover * .5 + (mobile && !CHARACTER.isPortrait ? vh * .2 : 0), a: 1};
      return {hero: p, about: p, works: p, outro: p};
    }
    const z = cover * 1.07, Wz = z * actor.aspect;
    return {
      hero: {cx, h: cover, by: vh * .5 + cover * .5 + (mobile ? vh * .2 : 0), a: 1},
      about: {cx: mobile ? cx : Math.min(cx + vw * .04, Wz / 2), h: z, by: vh * .5 + z * .5, a: 1},
      works: {cx, h: cover, by: vh * .5 + cover * .5, a: 1},
      outro: {cx, h: cover, by: vh * .5 + cover * .5, a: 0}
    };
  }
  if (mobile) return {
    hero: {cx: vw * .5, h: vh * .58, by: vh * 1.02, a: 1},
    about: {cx: vw * .62, h: vh * .4, by: vh * 1.03, a: .32},
    works: {cx: vw * .5, h: vh * .3, by: vh * 1.04, a: 0},
    outro: {cx: vw * .7, h: vh * .34, by: vh * .9, a: .55}
  };
  return {
    hero: {cx: vw * .58, h: Math.min(vh * 1.0, vw * .62), by: vh * 1.03, a: 1},
    about: {cx: vw * .77, h: vh * .9, by: vh * 1.03, a: 1},
    works: {cx: vw * .83, h: vh * .66, by: vh * 1.02, a: .95},
    outro: {cx: vw * .76, h: vh * .5, by: vh * .82, a: 1}
  };
}
const lerpPose = (p, q, t) => ({cx: mix(p.cx, q.cx, t), h: mix(p.h, q.h, t), by: mix(p.by, q.by, t), a: mix(p.a, q.a, t)});

/* ===== 追视 ===== */
const gaze = {x: 0, y: 0};
const DIRS = {n: 'UP', s: 'DOWN', e: 'RIGHT', w: 'LEFT'};
function gazeKey(x, y) {
  if (Math.hypot(x, y) < .28) return 'c';
  const a = Math.atan2(y, x);
  const keys = ['e', 'se', 's', 'sw', 'w', 'nw', 'n', 'ne'];
  return keys[(Math.round(a / (Math.PI / 4)) + 8) % 8];
}
function lookText(k) {
  if (k === 'c') return 'LOOKING AT YOU';
  return 'LOOKING ' + k.split('').map(c => DIRS[c]).join(' ');
}

/* ===== 主循环 ===== */
const navLinks = $$('.nav nav a');
let last = performance.now(), lastLook = '';
function frame(now) {
  const dt = Math.min(.05, (now - last) / 1000); last = now;
  const y = scrollY, {vw, vh} = L;
  const t = clamp((y - L.jTop) / Math.max(1, L.jLen));
  const jEnd = L.jTop + L.jLen;
  const wT = clamp((y - jEnd) / Math.max(1, L.wTop - jEnd));
  const oT = clamp((y - (L.oTop - vh)) / vh);
  const op = clamp((y - L.oTop) / Math.max(1, L.oLen));

  // 文字层
  const heroOut = span(.05, .2, t);
  heroEls.forEach(el => { el.style.opacity = 1 - heroOut; el.style.transform = `translateY(${-heroOut * 40}px)`; el.style.visibility = heroOut > .99 ? 'hidden' : 'visible'; });
  cue.style.opacity = 1 - span(0, .05, t);
  const aboutIn = span(.24, .36, t) * (1 - span(.93, 1, t));
  aboutP.style.opacity = aboutIn;
  aboutP.style.pointerEvents = aboutIn > .8 ? 'auto' : 'none';
  aboutP.style.translate = `0 ${(1 - span(.24, .36, t)) * 50}px`;
  tlItems.forEach((li, i) => { const r = span(.34 + i * .08, .42 + i * .08, t); li.style.opacity = r; li.style.transform = `translateY(${(1 - r) * 18}px)`; });

  // 导航
  const sec = y < L.jTop + L.jLen * .3 ? 'hello' : y < jEnd + vh * .5 ? 'about' : y < L.oTop - vh * .4 ? 'works' : 'contact';
  navLinks.forEach(a => a.classList.toggle('on', a.dataset.sec === sec));

  // 姿态
  const P = poses();
  let pose = lerpPose(P.hero, P.about, span(.1, .36, t));
  pose = lerpPose(pose, P.works, ease(wT));
  pose = lerpPose(pose, P.outro, ease(oT));
  let rot = 0;
  if (oT > 0 && !reduced && !CHARACTER.fullFrame) {
    pose.by += Math.sin(now / 900) * 12 * oT;
    rot = Math.sin(now / 1300) * .07 * oT;
    const fall = span(.5, .95, op);
    pose.by += fall * vh * 1.2;
    rot += fall * 1.6;
  }

  // 追视
  const heroW = (1 - span(.03, .12, t)) * (1 - wT);
  const h = pose.h, w = h * actor.aspect;
  const left = pose.cx - w / 2, top = pose.by - h;
  const hx = left + w * CHARACTER.face.x, hy = top + h * CHARACTER.face.y;
  let gx = 0, gy = 0;
  if (finePointer && ptr.has) {
    gx = clamp((ptr.x - hx) / (vw * .32), -1, 1);
    gy = clamp((ptr.y - hy) / (vh * .36), -1, 1);
  } else if (!reduced) {
    gx = Math.sin(now / 1700) * .8; gy = Math.sin(now / 2300) * .45;
  }
  gx *= heroW; gy *= heroW;
  const k = reduced ? 1 : 1 - Math.pow(.0008, dt);
  gaze.x += (gx - gaze.x) * k; gaze.y += (gy - gaze.y) * k;
  const key = gazeKey(gaze.x, gaze.y);
  const lt = lookText(gazeKey(gx, gy));
  if (lt !== lastLook) { lookEl.textContent = lt; lastLook = lt; }

  // 波纹轨迹
  if (gl && actor.ready) {
    tctx.fillStyle = 'rgba(128,128,0,.075)';
    tctx.fillRect(0, 0, trail.width, trail.height);
    if (!reduced && ptr.has) stamp(ptr.lx || ptr.x, ptr.ly || ptr.y, ptr.x, ptr.y);
  }
  ptr.lx = ptr.x; ptr.ly = ptr.y;

  if (actor.ready && gl) {
    if (CHARACTER.gaze && key !== curKey && gazeTex[key]) { prevKey = curKey; curKey = key; mixT = 0; }
    mixT = Math.min(1, mixT + dt / .16);
    const onVideo = CHARACTER.videos ? videoStep(y) : false;
    if (onVideo && curKey !== 'c') { curKey = prevKey = 'c'; mixT = 1; }
    const ta = onVideo ? vids.tex : CHARACTER.gaze ? (gazeTex[prevKey] || texA) : texA;
    const tb = onVideo ? vids.tex : CHARACTER.gaze ? (gazeTex[curKey] || texA) : texA;
    const sx = cv.width / vw;
    gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
    gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, ta);
    gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, tb);
    gl.activeTexture(gl.TEXTURE2);
    if (!texT) texT = mkTex(trail, false);
    else { gl.bindTexture(gl.TEXTURE_2D, texT); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, trail); }
    const shift = CHARACTER.gaze || CHARACTER.fullFrame ? 0 : 10;
    gl.uniform4f(loc.uRect, (left + gaze.x * shift) * sx, (top + gaze.y * shift * .5) * sx, w * sx, h * sx);
    gl.uniform2f(loc.uRes, cv.width, cv.height);
    gl.uniform2f(loc.uGaze, gaze.x, gaze.y);
    const f = CHARACTER.face;
    gl.uniform4f(loc.uFace, f.x, f.y, f.rx, f.ry);
    gl.uniform1f(loc.uWarp, CHARACTER.gaze || CHARACTER.noWarp ? 0 : 1);
    gl.uniform1f(loc.uMix, ease(mixT));
    gl.uniform1f(loc.uTime, now / 1000);
    gl.uniform1f(loc.uFx, reduced ? 0 : 1);
    gl.uniform1f(loc.uAlpha, pose.a);
    gl.uniform1f(loc.uRot, rot);
    gl.uniform1f(loc.uFeather, CHARACTER.fullFrame && L.mobile && !CHARACTER.isPortrait ? 1 : 0);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  } else if (fallbackImg) {
    const s = h / fallbackImg.naturalHeight;
    fallbackImg.style.opacity = pose.a;
    fallbackImg.style.transform = `translate(${left + gaze.x * 10}px,${top}px) rotate(${rot}rad) scale(${s})`;
  }

  folderEyes();
  props.step(dt, op, oT, now);
  requestAnimationFrame(frame);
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
  works.scrollIntoView({behavior: reduced ? 'auto' : 'smooth'});
  setTimeout(openVault, reduced ? 50 : 1100);
});

/* ===== 结尾：失重漂浮，再落地 ===== */
const ICONS = [
  {w: 128, s: '<svg viewBox="0 0 120 80"><rect x="18" y="6" width="84" height="56" rx="6" fill="#2c2a22"/><rect x="24" y="12" width="72" height="44" rx="3" fill="#3f7d5c"/><path d="M32 46 46 32l10 8 18-18" stroke="#f3ead8" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M6 64h108l-8 12H14z" fill="#e8e0cc"/></svg>'},
  {w: 96, s: '<svg viewBox="0 0 90 90"><rect width="90" height="90" rx="14" fill="#f3ead8"/><g stroke="#2c2a22" stroke-width="2"><path d="M20 20v50M38 14v56M56 30v44M72 18v40"/></g><rect x="15" y="30" width="10" height="26" fill="#3f7d5c"/><rect x="33" y="24" width="10" height="22" fill="#c4473a"/><rect x="51" y="40" width="10" height="24" fill="#3f7d5c"/><rect x="67" y="26" width="10" height="20" fill="#3f7d5c"/></svg>'},
  {w: 84, s: '<svg viewBox="0 0 80 80"><path fill="#ec8a2c" d="M34 2h12l2 10 8 3 8-6 8 8-6 8 3 8 10 2v12l-10 2-3 8 6 8-8 8-8-6-8 3-2 10H34l-2-10-8-3-8 6-8-8 6-8-3-8-10-2V34l10-2 3-8-6-8 8-8 8 6 8-3z"/><circle cx="40" cy="40" r="13" fill="#5d5c49"/></svg>'},
  {w: 120, s: '<svg viewBox="0 0 120 70"><path d="M10 40c0-18 22-30 50-30 26 0 40 12 46 22l12-12-2 20 2 20-12-10c-8 10-22 16-46 16C30 66 10 58 10 40z" fill="#2f6a8f"/><path d="M14 44c10 10 30 14 46 14 18 0 32-4 42-12" fill="#f3ead8" opacity=".9"/><circle cx="34" cy="34" r="4" fill="#f3ead8"/><path d="M40 4c0 6-4 8-4 8M46 2c2 6 0 10 0 10" stroke="#9cc6e0" stroke-width="3" fill="none" stroke-linecap="round"/></svg>'},
  {w: 90, s: '<svg viewBox="0 0 80 110"><path d="M40 6v72" stroke="#2c2a22" stroke-width="4"/><path d="M42 10 72 62H42z" fill="#f3ead8"/><path d="M38 14 12 60h26z" fill="#e8b35e"/><rect x="8" y="78" width="64" height="8" rx="3" fill="#2c2a22"/><rect x="10" y="86" width="14" height="20" rx="4" fill="#9cc6e0"/><rect x="56" y="86" width="14" height="20" rx="4" fill="#9cc6e0"/></svg>'},
  {w: 74, s: '<svg viewBox="0 0 70 70"><circle cx="35" cy="35" r="33" fill="#2c2a22"/><text x="35" y="48" text-anchor="middle" font-family="Georgia,serif" font-size="38" fill="#ffb25e">Σ</text></svg>'},
  {w: 82, s: '<svg viewBox="0 0 80 60"><rect width="80" height="60" rx="12" fill="#3f7d5c"/><text x="40" y="41" text-anchor="middle" font-family="ui-monospace,Menlo,monospace" font-size="26" fill="#f3ead8">{ }</text></svg>'},
  {w: 110, s: '<svg viewBox="0 0 110 30"><rect x="14" y="7" width="78" height="16" fill="#ec8a2c"/><rect x="92" y="7" width="12" height="16" rx="3" fill="#e79aa0"/><path d="M14 7 0 15l14 8z" fill="#f3d6a6"/><path d="M0 15l5-3v6z" fill="#2c2a22"/></svg>'}
];
const props = (() => {
  const box = $('#props');
  const items = ICONS.map((ic, i) => {
    const el = document.createElement('div');
    el.className = 'prop';
    el.style.width = ic.w + 'px'; el.style.height = ic.w + 'px';
    el.innerHTML = ic.s;
    box.appendChild(el);
    return {el, r: ic.w / 2, x: 0, y: 0, vx: 0, vy: 0, a: Math.random() * 6, va: 0, seed: i * 1.7};
  });
  let placed = false, wasFalling = false;
  function place() {
    const W = box.clientWidth, H = box.clientHeight;
    items.forEach((it, i) => {
      it.x = W * (.42 + (i % 4) * .15) + Math.random() * 30;
      it.y = H * (.2 + Math.floor(i / 4) * .45) + Math.random() * 40;
      it.vx = (Math.random() - .5) * 30; it.vy = (Math.random() - .5) * 30; it.va = (Math.random() - .5) * .6;
    });
    placed = true;
  }
  function step(dt, op, oT, now) {
    if (oT <= 0) return;
    const W = box.clientWidth, H = box.clientHeight;
    if (!placed && W) place();
    const falling = op > .55;
    if (!falling && wasFalling) items.forEach(it => { it.vy = -260 - Math.random() * 200; it.va = (Math.random() - .5) * 2; });
    wasFalling = falling;
    const br = box.getBoundingClientRect();
    items.forEach(it => {
      if (reduced) { it.el.style.transform = `translate(${it.x - it.r}px,${it.y - it.r}px)`; return; }
      if (falling) { it.vy += 1600 * dt; }
      else {
        it.vx += Math.sin(now / 1000 + it.seed) * 8 * dt;
        it.vy += Math.cos(now / 1200 + it.seed * 2) * 8 * dt;
        it.vx *= Math.pow(.6, dt); it.vy *= Math.pow(.6, dt);
        if (Math.hypot(it.vx, it.vy) < 12) { it.vx += (Math.random() - .5) * 20; it.vy += (Math.random() - .5) * 20; }
      }
      const px = ptr.x - br.left, py = ptr.y - br.top, d = Math.hypot(it.x - px, it.y - py);
      if (ptr.has && d < 150 && d > 1) { const f = (150 - d) * 9 * dt; it.vx += (it.x - px) / d * f * 6; it.vy += (it.y - py) / d * f * 6; it.va += f * .02; }
      it.x += it.vx * dt; it.y += it.vy * dt; it.a += it.va * dt; it.va *= Math.pow(.7, dt);
      if (it.x < it.r) { it.x = it.r; it.vx = Math.abs(it.vx) * .6; }
      if (it.x > W - it.r) { it.x = W - it.r; it.vx = -Math.abs(it.vx) * .6; }
      if (it.y < it.r + 60) { it.y = it.r + 60; it.vy = Math.abs(it.vy) * .6; }
      if (it.y > H - it.r * .7) { it.y = H - it.r * .7; it.vy = -Math.abs(it.vy) * (falling ? .32 : .6); it.vx *= falling ? .9 : 1; it.va *= .8; }
      it.el.style.transform = `translate(${it.x - it.r}px,${it.y - it.r}px) rotate(${it.a}rad)`;
    });
  }
  addEventListener('resize', () => { placed = false; });
  return {step};
})();

/* ===== 启动 ===== */
addEventListener('resize', resize);
addEventListener('load', layout);
initActor().catch(e => console.warn('人物图片加载失败', e)).finally(() => { resize(); requestAnimationFrame(frame); });
}
