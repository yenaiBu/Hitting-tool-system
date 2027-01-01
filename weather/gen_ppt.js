// ============================================================
// SLIDE DIMENSIONS
// ============================================================
const PptxGenJS = require("pptxgenjs");
const pres = new PptxGenJS();
pres.layout = "LAYOUT_16x9";
const SLIDE_W = 10;
const SLIDE_H = 5.625;
const MARGIN = 0.5;
const CX = MARGIN, CY = MARGIN;
const CW = SLIDE_W - MARGIN * 2;
const CH = SLIDE_H - MARGIN * 2;
const CENTER_X = SLIDE_W / 2;
// ============================================================

// ============================================================
// COLOR PALETTE — Forest & Moss (竹林禅院)
// ============================================================
const C = {
  forest: "2C5F2D",      // 主色 竹青
  moss: "97BC62",        // 次色 竹绿
  cream: "F5F5F5",       // 宣纸
  ink: "1B2A1B",         // 墨色
  seal: "A8432F",        // 朱砂印章
  sand: "E7E8D1",        // 沙地
  sage: "A7BEAE",        // 苔青
  muted: "6F7A6D",       // 淡墨
};
// ============================================================

// ============================================================
// CONTAINER SYSTEM — REQUIRED
// ============================================================
function createVirtualNode(type, data, parentX = 0, parentY = 0) {
  const opts = data.opts || {};
  const node = {
    type, data,
    absX: parentX + (opts.x || 0),
    absY: parentY + (opts.y || 0),
    w: opts.w || 0, h: opts.h || 0,
    children: []
  };
  node.addShape = function(shapeType, opts = {}) {
    const child = createVirtualNode('shape', { shapeType, opts }, node.absX, node.absY);
    node.children.push(child); return child;
  };
  node.addText = function(text, opts = {}) {
    const safeOpts = { fit: "shrink", ...opts };
    const child = createVirtualNode('text', { text, opts: safeOpts }, node.absX, node.absY);
    node.children.push(child); return child;
  };
  return node;
}
function flattenNode(node, realSlide) {
  const absOpts = { ...node.data.opts, x: node.absX, y: node.absY };
  if (node.type === 'shape') realSlide.addShape(node.data.shapeType, absOpts);
  else if (node.type === 'text') realSlide.addText(node.data.text, absOpts);
  node.children.forEach(c => flattenNode(c, realSlide));
}
const origAddSlide = pres.addSlide.bind(pres);
pres.addSlide = function(options) {
  const realSlide = origAddSlide(options);
  const vs = {
    children: [],
    set background(v) { realSlide.background = v; },
    get background() { return realSlide.background; },
    addShape(type, opts = {}) {
      const n = createVirtualNode('shape', { shapeType: type, opts });
      this.children.push(n); return n;
    },
    addText(text, opts = {}) {
      const safeOpts = { fit: "shrink", ...opts };
      const n = createVirtualNode('text', { text, opts: safeOpts });
      this.children.push(n); return n;
    },
    addTable(tableData, opts = {}) {
      const child = createVirtualNode('table', { tableData, opts: { ...opts, fit: "shrink" } });
      this.children.push(child); return child;
    },
    render() { this.children.forEach(c => flattenNode(c, realSlide)); }
  };
  return vs;
};
// ============================================================

// ============================================================
// SLIDE 1: Cover 封面
// ============================================================
{
  const s = pres.addSlide();
  s.background = { color: C.forest };

  // 装饰色带
  s.addShape(pres.shapes.RECTANGLE, {
    x: 0, y: SLIDE_H - 0.06, w: SLIDE_W, h: 0.06,
    fill: { color: C.seal }, line: { color: C.seal }
  });
  s.addShape(pres.shapes.RECTANGLE, {
    x: 0, y: 0, w: SLIDE_W, h: 0.06,
    fill: { color: C.seal }, line: { color: C.seal }
  });

  // 朱砂印章
  const seal = s.addShape(pres.shapes.ROUNDED_RECTANGLE, {
    x: CENTER_X - 0.45, y: 0.9, w: 0.9, h: 0.9,
    fill: { color: C.seal }, line: { color: C.seal }
  });
  seal.addText("禅", {
    x: 0, y: 0, w: 0.9, h: 0.9,
    fontSize: 28, bold: true, color: C.cream, align: "center", valign: "middle",
    fontFace: "SimSun", charSpacing: 0
  });

  // 主标题
  s.addText("竹 林 禅 院", {
    x: CX, y: 2.0, w: CW, h: 1.1,
    fontSize: 54, bold: true, color: C.cream, align: "center",
    fontFace: "SimSun", charSpacing: 20
  });
  s.addText("观 天 小 筑", {
    x: CX, y: 3.1, w: CW, h: 0.9,
    fontSize: 36, color: C.moss, align: "center",
    fontFace: "SimSun", charSpacing: 14
  });

  // 副标语
  s.addText("风过疏竹不留声  ·  雁渡寒潭不留影", {
    x: CX, y: 4.2, w: CW, h: 0.6,
    fontSize: 14, color: C.sage, align: "center",
    fontFace: "SimSun", charSpacing: 6
  });

  // 装饰横线
  s.addShape(pres.shapes.RECTANGLE, {
    x: CENTER_X - 1.5, y: 4.85, w: 3, h: 0.02,
    fill: { color: C.moss }, line: { color: C.moss }
  });

  s.render();
}

// ============================================================
// SLIDE 2: Table of Contents 目录
// ============================================================
{
  const s = pres.addSlide();
  s.background = { color: C.cream };

  // 顶部色带
  s.addShape(pres.shapes.RECTANGLE, {
    x: 0, y: 0, w: SLIDE_W, h: 0.06, fill: { color: C.forest }, line: { color: C.forest }
  });

  // 标题
  s.addText("目  录", {
    x: CX, y: 0.45, w: CW, h: 0.7,
    fontSize: 32, bold: true, color: C.forest, align: "center",
    fontFace: "SimSun", charSpacing: 8
  });
  s.addShape(pres.shapes.RECTANGLE, {
    x: CENTER_X - 0.8, y: 1.18, w: 1.6, h: 0.03,
    fill: { color: C.seal }, line: { color: C.seal }
  });

  const items = [
    { n: "壹", t: "项目概述", d: "Project Overview" },
    { n: "贰", t: "技术栈", d: "Tech Stack" },
    { n: "叁", t: "系统架构", d: "Architecture" },
    { n: "肆", t: "后端接口", d: "Backend APIs" },
    { n: "伍", t: "核心功能", d: "Weather + Mood Poetry" },
    { n: "陆", t: "问题修复", d: "Router & Config Fixes" },
    { n: "柒", t: "总结", d: "Summary & Demo" },
  ];

  const colW = (CW - 0.5) / 2;
  items.forEach((it, i) => {
    const col = i % 2;
    const row = Math.floor(i / 2);
    const x = CX + col * (colW + 0.5);
    const y = 1.6 + row * 0.78;

    // 编号圆
    const circ = s.addShape(pres.shapes.OVAL, {
      x, y: y + 0.08, w: 0.55, h: 0.55,
      fill: { color: C.forest }, line: { color: C.forest }
    });
    circ.addText(it.n, {
      x: 0, y: 0, w: 0.55, h: 0.55,
      fontSize: 16, bold: true, color: C.cream, align: "center", valign: "middle",
      fontFace: "SimSun"
    });
    // 标题
    s.addText(it.t, {
      x: x + 0.7, y, w: colW - 0.7, h: 0.35,
      fontSize: 18, bold: true, color: C.ink, fontFace: "SimSun"
    });
    // 英文
    s.addText(it.d, {
      x: x + 0.7, y: y + 0.35, w: colW - 0.7, h: 0.3,
      fontSize: 10, color: C.muted, italic: true
    });
  });

  s.render();
}

// ============================================================
// SLIDE 3: Project Overview 项目概述
// ============================================================
{
  const s = pres.addSlide();
  s.background = { color: C.cream };
  s.addShape(pres.shapes.RECTANGLE, {
    x: 0, y: 0, w: SLIDE_W, h: 0.06, fill: { color: C.forest }, line: { color: C.forest }
  });

  // 左侧色条
  s.addShape(pres.shapes.RECTANGLE, {
    x: CX, y: 0.6, w: 0.04, h: 0.55, fill: { color: C.seal }, line: { color: C.seal }
  });
  s.addText("项目概述  Project Overview", {
    x: CX + 0.15, y: 0.55, w: CW - 0.2, h: 0.7,
    fontSize: 24, bold: true, color: C.ink, fontFace: "SimSun", charSpacing: 4
  });

  // 主体段落
  const bodyX = CX;
  const bodyW = CW;
  const p1 = s.addShape(pres.shapes.ROUNDED_RECTANGLE, {
    x: bodyX, y: 1.4, w: bodyW, h: 1.4,
    fill: { color: C.sand }, line: { color: C.moss, width: 1 }
  });
  p1.addText("竹林禅院·观天小筑 是一个融合「天气查询」与「情绪诗句」的古典禅院风 Web 应用。", {
    x: 0.3, y: 0.15, w: bodyW - 0.6, h: 0.55,
    fontSize: 14, color: C.ink, fontFace: "SimSun", charSpacing: 1, autoFit: false, fit: "none"
  });
  p1.addText("前端采用 Vue 2 + Element UI，后端基于 Spring Boot + MyBatis，双方通过 RESTful 接口联调。系统接入第三方「天行 API」获取实时天气与情绪诗句数据，整体视觉采用宣纸、竹影、朱砂印章等东方元素。", {
    x: 0.3, y: 0.75, w: bodyW - 0.6, h: 0.55,
    fontSize: 12, color: C.muted, autoFit: false, fit: "none"
  });

  // 三个亮点卡片
  const cards = [
    { t: "观 天", d: "实时天气查询\n省市级行政区\n五日天时预报", icon: "☁" },
    { t: "拈 花", d: "情绪诗句随机\n离别·人生·生活·四季\n分类拈取", icon: "❀" },
    { t: "禅 意", d: "古典宣纸视觉\n竹影摇曳动画\n朱砂印章点缀", icon: "禅" },
  ];
  const cardW = (CW - 0.4) / 3;
  cards.forEach((c, i) => {
    const x = CX + i * (cardW + 0.2);
    const card = s.addShape(pres.shapes.ROUNDED_RECTANGLE, {
      x, y: 3.05, w: cardW, h: 2.0,
      fill: { color: C.forest }, line: { color: C.forest }
    });
    card.addText(c.icon, {
      x: 0, y: 0.15, w: cardW, h: 0.8,
      fontSize: 36, color: C.moss, align: "center", valign: "middle", fontFace: "SimSun"
    });
    card.addText(c.t, {
      x: 0, y: 0.9, w: cardW, h: 0.45,
      fontSize: 22, bold: true, color: C.cream, align: "center", fontFace: "SimSun", charSpacing: 4
    });
    card.addText(c.d, {
      x: 0.15, y: 1.35, w: cardW - 0.3, h: 0.55,
      fontSize: 11, color: C.sage, align: "center", autoFit: false, fit: "none"
    });
  });

  s.render();
}

// ============================================================
// SLIDE 4: Tech Stack 技术栈
// ============================================================
{
  const s = pres.addSlide();
  s.background = { color: C.cream };
  s.addShape(pres.shapes.RECTANGLE, {
    x: 0, y: 0, w: SLIDE_W, h: 0.06, fill: { color: C.forest }, line: { color: C.forest }
  });
  s.addShape(pres.shapes.RECTANGLE, {
    x: CX, y: 0.6, w: 0.04, h: 0.55, fill: { color: C.seal }, line: { color: C.seal }
  });
  s.addText("技术栈  Tech Stack", {
    x: CX + 0.15, y: 0.55, w: CW - 0.2, h: 0.7,
    fontSize: 24, bold: true, color: C.ink, fontFace: "SimSun", charSpacing: 4
  });

  const stacks = [
    { title: "前 端", color: "D62828", items: ["Vue 2.x", "Vue Router", "Element UI", "Axios", "Webpack (Vue CLI)"] },
    { title: "后 端", color: "003049", items: ["Spring Boot 2.x", "MyBatis", "MyBatis-Plus", "MySQL", "RestTemplate"] },
    { title: "第三 方", color: "2A9D8F", items: ["天行天气 API", "情绪诗句 API", "RESTful 调用", "JSON 数据格式"] },
  ];

  const colW = (CW - 0.5) / 3;
  stacks.forEach((st, i) => {
    const x = CX + i * (colW + 0.2);
    // 标题色条
    s.addShape(pres.shapes.RECTANGLE, {
      x, y: 1.4, w: colW, h: 0.55,
      fill: { color: st.color }, line: { color: st.color }
    });
    s.addText(st.title, {
      x, y: 1.4, w: colW, h: 0.55,
      fontSize: 18, bold: true, color: "FFFFFF", align: "center", valign: "middle",
      fontFace: "SimSun", charSpacing: 6
    });
    // 内容卡片
    const body = s.addShape(pres.shapes.ROUNDED_RECTANGLE, {
      x, y: 2.0, w: colW, h: 3.0,
      fill: { color: "FFFFFF" }, line: { color: C.moss, width: 1 }
    });
    st.items.forEach((it, j) => {
      body.addText("● " + it, {
        x: 0.25, y: 0.25 + j * 0.45, w: colW - 0.5, h: 0.4,
        fontSize: 13, color: C.ink, fontFace: "SimSun"
      });
    });
  });

  s.render();
}

// ============================================================
// SLIDE 5: Architecture 系统架构
// ============================================================
{
  const s = pres.addSlide();
  s.background = { color: C.cream };
  s.addShape(pres.shapes.RECTANGLE, {
    x: 0, y: 0, w: SLIDE_W, h: 0.06, fill: { color: C.forest }, line: { color: C.forest }
  });
  s.addShape(pres.shapes.RECTANGLE, {
    x: CX, y: 0.6, w: 0.04, h: 0.55, fill: { color: C.seal }, line: { color: C.seal }
  });
  s.addText("系统架构  Architecture", {
    x: CX + 0.15, y: 0.55, w: CW - 0.2, h: 0.7,
    fontSize: 24, bold: true, color: C.ink, fontFace: "SimSun", charSpacing: 4
  });

  // Layer 1: 前端浏览器
  const front = s.addShape(pres.shapes.ROUNDED_RECTANGLE, {
    x: 1.5, y: 1.3, w: 7, h: 0.78,
    fill: { color: C.forest }, line: { color: C.forest }
  });
  front.addText("浏览器 · Vue 2 SPA  |  http://localhost:8080", {
    x: 0.15, y: 0.06, w: 6.7, h: 0.34,
    fontSize: 13, bold: true, color: C.cream, fontFace: "SimSun"
  });
  front.addText("HomeView · WeatherView · MoodPoetryView (Element UI)", {
    x: 0.15, y: 0.4, w: 6.7, h: 0.32,
    fontSize: 10, color: C.sage
  });

  s.addShape(pres.shapes.DOWN_ARROW, {
    x: CENTER_X - 0.12, y: 2.15, w: 0.24, h: 0.25,
    fill: { color: C.moss }, line: { color: C.moss }
  });
  s.addText("Axios → /api proxy", {
    x: CENTER_X - 1.2, y: 2.15, w: 2.4, h: 0.25,
    fontSize: 9, color: C.muted, align: "center", italic: true
  });

  // Layer 2 三列：MySQL / Spring Boot / 天行 API
  const colY = 2.6;
  const colH = 1.1;
  // 列宽 + 间距设计（避免重叠）
  const col1x = CX + 0.05;      // MySQL 起始
  const col1w = 1.8;
  const gap12 = 0.4;
  const col2x = col1x + col1w + gap12;  // Boot 起始
  const col2w = 3.3;
  const gap23 = 0.4;
  const col3x = col2x + col2w + gap23;  // API 起始
  const col3w = 1.8;

  // MySQL
  const db = s.addShape(pres.shapes.ROUNDED_RECTANGLE, {
    x: col1x, y: colY, w: col1w, h: colH,
    fill: { color: C.sand }, line: { color: C.moss, width: 1 }
  });
  db.addText("MySQL", {
    x: 0, y: 0.12, w: col1w, h: 0.35,
    fontSize: 14, bold: true, color: C.forest, align: "center", fontFace: "SimSun"
  });
  db.addText("city 表 省市行政区", {
    x: 0.05, y: 0.52, w: col1w - 0.1, h: 0.45,
    fontSize: 10, color: C.muted, align: "center", autoFit: false, fit: "none"
  });

  // Spring Boot
  const back = s.addShape(pres.shapes.ROUNDED_RECTANGLE, {
    x: col2x, y: colY, w: col2w, h: colH,
    fill: { color: "003049" }, line: { color: "003049" }
  });
  back.addText("Spring Boot :8081", {
    x: 0, y: 0.1, w: col2w, h: 0.32,
    fontSize: 13, bold: true, color: C.cream, align: "center", fontFace: "SimSun"
  });
  back.addText("WeatherCtrl", {
    x: 0.05, y: 0.46, w: col2w - 0.1, h: 0.25,
    fontSize: 10, color: C.sage, align: "center"
  });
  back.addText("+ ProvinceCityCtrl", {
    x: 0.05, y: 0.73, w: col2w - 0.1, h: 0.25,
    fontSize: 10, color: C.sage, align: "center"
  });

  // 天行 API
  const api = s.addShape(pres.shapes.ROUNDED_RECTANGLE, {
    x: col3x, y: colY, w: col3w, h: colH,
    fill: { color: C.sand }, line: { color: C.moss, width: 1 }
  });
  api.addText("天行 API", {
    x: 0, y: 0.12, w: col3w, h: 0.35,
    fontSize: 14, bold: true, color: C.forest, align: "center", fontFace: "SimSun"
  });
  api.addText("天气查询 情绪诗句", {
    x: 0.05, y: 0.52, w: col3w - 0.1, h: 0.45,
    fontSize: 10, color: C.muted, align: "center", autoFit: false, fit: "none"
  });

  // 下方说明文字
  s.addText("前后端分离架构  |  前端 /api 代理 → Spring Boot 内部转发 MySQL + 天行 API", {
    x: CX, y: colY + colH + 0.45, w: CW, h: 0.3,
    fontSize: 11, color: C.muted, align: "center", italic: true
  });

  s.render();
}

// ============================================================
// SLIDE 6: Backend APIs 后端接口
// ============================================================
{
  const s = pres.addSlide();
  s.background = { color: C.cream };
  s.addShape(pres.shapes.RECTANGLE, {
    x: 0, y: 0, w: SLIDE_W, h: 0.06, fill: { color: C.forest }, line: { color: C.forest }
  });
  s.addShape(pres.shapes.RECTANGLE, {
    x: CX, y: 0.6, w: 0.04, h: 0.55, fill: { color: C.seal }, line: { color: C.seal }
  });
  s.addText("后端接口  Backend APIs", {
    x: CX + 0.15, y: 0.55, w: CW - 0.2, h: 0.7,
    fontSize: 24, bold: true, color: C.ink, fontFace: "SimSun", charSpacing: 4
  });

  const rows = [
    ["GET", "/weather/selectweather", "天气查询", "cityId → 实时天气 + 五日天时"],
    ["GET", "/weather/moodpoetry", "情绪诗句", "type(可选) → 随机/分类诗句"],
    ["GET", "/provincecity/listprovinces", "省份列表", "无需参数"],
    ["GET", "/provincecity/listcitybyprovinceid", "城市列表", "provinceId → 下属城市"],
  ];

  // 表头
  const header = s.addShape(pres.shapes.RECTANGLE, {
    x: CX, y: 1.35, w: CW, h: 0.5,
    fill: { color: C.forest }, line: { color: C.forest }
  });
  const headers = ["方法", "路径", "功能", "参数 / 说明"];
  const colWidths = [CW * 0.1, CW * 0.32, CW * 0.22, CW * 0.36];
  headers.forEach((h, i) => {
    header.addText(h, {
      x: colWidths.slice(0, i).reduce((a, b) => a + b, 0), y: 0,
      w: colWidths[i], h: 0.5,
      fontSize: 13, bold: true, color: C.cream, align: "center", valign: "middle",
      fontFace: "SimSun"
    });
  });

  // 数据行（带间隙，避免边框/文字溢出）
  const rowH = 0.7;
  const rowGap = 0.05;
  rows.forEach((row, ri) => {
    const y = 1.92 + ri * (rowH + rowGap);
    const bg = s.addShape(pres.shapes.RECTANGLE, {
      x: CX, y, w: CW, h: rowH,
      fill: { color: ri % 2 === 0 ? C.sand : C.cream }, line: { color: C.moss, width: 0.5 }
    });
    row.forEach((cell, ci) => {
      bg.addText(cell, {
        x: colWidths.slice(0, ci).reduce((a, b) => a + b, 0) + 0.08, y: 0.06,
        w: colWidths[ci] - 0.16, h: rowH - 0.08,
        fontSize: 9,
        bold: ci === 0,
        color: ci === 0 ? C.seal : C.ink,
        fontFace: ci === 0 ? "Consolas" : "SimSun",
        valign: "middle"
      });
    });
  });

  s.render();
}

// ============================================================
// SLIDE 7: Weather Feature 观天查询
// ============================================================
{
  const s = pres.addSlide();
  s.background = { color: C.cream };
  s.addShape(pres.shapes.RECTANGLE, {
    x: 0, y: 0, w: SLIDE_W, h: 0.06, fill: { color: C.forest }, line: { color: C.forest }
  });
  s.addShape(pres.shapes.RECTANGLE, {
    x: CX, y: 0.6, w: 0.04, h: 0.55, fill: { color: C.seal }, line: { color: C.seal }
  });
  s.addText("核心功能（一）· 观天查询", {
    x: CX + 0.15, y: 0.55, w: CW - 0.2, h: 0.7,
    fontSize: 24, bold: true, color: C.ink, fontFace: "SimSun", charSpacing: 4
  });

  // 左侧：功能流程
  const leftX = CX;
  const leftW = CW * 0.48;
  const steps = [
    { n: "①", t: "省市下拉", d: "前端通过 /provincecity 接口加载省市树" },
    { n: "②", t: "发起查询", d: "携带 cityId 调用 /weather/selectweather" },
    { n: "③", t: "后端代理", d: "RestTemplate 转发到天行天气 API" },
    { n: "④", t: "结果展示", d: "主页 localStorage 缓存 + 实时刷新" },
  ];
  steps.forEach((st, i) => {
    const y = 1.4 + i * 0.95;
    const circle = s.addShape(pres.shapes.OVAL, {
      x: leftX, y: y + 0.1, w: 0.55, h: 0.55,
      fill: { color: C.forest }, line: { color: C.forest }
    });
    circle.addText(st.n, {
      x: 0, y: 0, w: 0.55, h: 0.55,
      fontSize: 16, bold: true, color: C.cream, align: "center", valign: "middle",
      fontFace: "SimSun"
    });
    s.addText(st.t, {
      x: leftX + 0.7, y, w: leftW - 0.7, h: 0.4,
      fontSize: 16, bold: true, color: C.ink, fontFace: "SimSun"
    });
    s.addText(st.d, {
      x: leftX + 0.7, y: y + 0.4, w: leftW - 0.7, h: 0.4,
      fontSize: 11, color: C.muted, autoFit: false, fit: "none"
    });
    if (i < steps.length - 1) {
      s.addShape(pres.shapes.DOWN_ARROW, {
        x: leftX + 0.15, y: y + 0.7, w: 0.25, h: 0.18,
        fill: { color: C.moss }, line: { color: C.moss }
      });
    }
  });

  // 右侧：数据字段卡片
  const rightX = CX + CW * 0.52;
  const rightW = CW * 0.46;
  const fieldBox = s.addShape(pres.shapes.ROUNDED_RECTANGLE, {
    x: rightX, y: 1.4, w: rightW, h: 3.8,
    fill: { color: C.forest }, line: { color: C.forest }
  });
  fieldBox.addText("天气接口返回字段", {
    x: 0.2, y: 0.15, w: rightW - 0.4, h: 0.4,
    fontSize: 14, bold: true, color: C.moss, fontFace: "SimSun"
  });
  const fields = ["city  城市", "weather  天气", "real  实时温度", "lowest / highest", "humidity  湿度", "wind / windsc", "quality  空气质量", "sunrise / sunset"];
  fields.forEach((f, i) => {
    fieldBox.addText("· " + f, {
      x: 0.25, y: 0.6 + i * 0.38, w: rightW - 0.5, h: 0.34,
      fontSize: 11, color: C.cream, fontFace: "Consolas"
    });
  });

  s.render();
}

// ============================================================
// SLIDE 8: Mood Poetry Feature 拈花诗句
// ============================================================
{
  const s = pres.addSlide();
  s.background = { color: C.cream };
  s.addShape(pres.shapes.RECTANGLE, {
    x: 0, y: 0, w: SLIDE_W, h: 0.06, fill: { color: C.forest }, line: { color: C.forest }
  });
  s.addShape(pres.shapes.RECTANGLE, {
    x: CX, y: 0.6, w: 0.04, h: 0.55, fill: { color: C.seal }, line: { color: C.seal }
  });
  s.addText("核心功能（二）· 拈花诗句", {
    x: CX + 0.15, y: 0.55, w: CW - 0.2, h: 0.7,
    fontSize: 24, bold: true, color: C.ink, fontFace: "SimSun", charSpacing: 4
  });

  // 左侧：分类卡片（5 等分，总宽 CW）
  const cats = [
    { v: null, label: "随心", sub: "Random" },
    { v: 1, label: "离别", sub: "Parting" },
    { v: 2, label: "人生", sub: "Life" },
    { v: 3, label: "生活", sub: "Living" },
    { v: 4, label: "四季", sub: "Seasons" },
  ];
  const catGap = 0.1;
  const catW = (CW - catGap * 4) / 5;
  cats.forEach((c, i) => {
    const x = CX + i * (catW + catGap);
    const card = s.addShape(pres.shapes.ROUNDED_RECTANGLE, {
      x, y: 1.4, w: catW, h: 1.45,
      fill: { color: C.seal }, line: { color: C.seal }
    });
    card.addText(c.label, {
      x: 0, y: 0.3, w: catW, h: 0.5,
      fontSize: 18, bold: true, color: C.cream, align: "center",
      fontFace: "SimSun", charSpacing: 2
    });
    card.addText(c.sub, {
      x: 0, y: 0.85, w: catW, h: 0.25,
      fontSize: 10, color: C.sand, align: "center", italic: true
    });
    card.addText(c.v == null ? "type: null" : "type: " + c.v, {
      x: 0, y: 1.1, w: catW, h: 0.22,
      fontSize: 8, color: C.sand, align: "center", fontFace: "Consolas"
    });
  });

  // 右侧：诗句结构
  const poemX = CX;
  const poemY = 3.15;
  const poemBox = s.addShape(pres.shapes.ROUNDED_RECTANGLE, {
    x: poemX, y: poemY, w: CW, h: 2.15,
    fill: { color: "FFFFFF" }, line: { color: C.moss, width: 1 }
  });
  poemBox.addText("接口返回结构示例", {
    x: 0.25, y: 0.12, w: CW - 0.5, h: 0.35,
    fontSize: 12, bold: true, color: C.forest, fontFace: "SimSun"
  });
  const codeLines = [
    '{',
    '  "code": 200,',
    '  "msg": "success",',
    '  "result": {',
    '    "type": 2,        // 分类',
    '    "title": "白鹿洞二首·其一",',
    '    "author": "王贞白",',
    '    "content": "读书不觉已春深，一寸光阴一寸金。"',
    '  }',
    '}',
  ];
  codeLines.forEach((line, i) => {
    poemBox.addText(line, {
      x: 0.3, y: 0.5 + i * 0.155, w: CW - 0.6, h: 0.15,
      fontSize: 9, color: line.includes('//') ? C.muted : C.ink,
      fontFace: "Consolas", charSpacing: 0
    });
  });

  s.render();
}

// ============================================================
// SLIDE 9: Fixes 问题修复
// ============================================================
{
  const s = pres.addSlide();
  s.background = { color: C.cream };
  s.addShape(pres.shapes.RECTANGLE, {
    x: 0, y: 0, w: SLIDE_W, h: 0.06, fill: { color: C.forest }, line: { color: C.forest }
  });
  s.addShape(pres.shapes.RECTANGLE, {
    x: CX, y: 0.6, w: 0.04, h: 0.55, fill: { color: C.seal }, line: { color: C.seal }
  });
  s.addText("问题修复  Fixes & Lessons", {
    x: CX + 0.15, y: 0.55, w: CW - 0.2, h: 0.7,
    fontSize: 24, bold: true, color: C.ink, fontFace: "SimSun", charSpacing: 4
  });

  const fixes = [
    {
      icon: "⚠",
      title: "NavigationDuplicated 路由错误",
      color: C.seal,
      desc: "WeatherView 查询后 push('/') 返回主页，已在主页时重复导航触发 Vue Router 报错",
      fix: "全局覆盖 VueRouter.prototype.push，catch 掉 NavigationDuplicated 这类预期错误"
    },
    {
      icon: "🔑",
      title: "city_id 行政区编码不匹配",
      color: C.seal,
      desc: "数据库自定义编号导致天行天气接口返回 code:250 数据为空，前端静默无响应",
      fix: "将城市表 city_id 更新为真实行政区编码（如沈阳→210100）"
    },
    {
      icon: "🔧",
      title: "开发服务器配置调整",
      color: C.forest,
      desc: "80 端口被 Windows 保留，history 路由刷新子路径 404，API 代理未生效",
      fix: "端口改为 8080 + historyApiFallback: true + /api 代理 pathRewrite"
    },
  ];

  fixes.forEach((fx, i) => {
    const y = 1.4 + i * 1.3;
    // 左侧色条
    s.addShape(pres.shapes.RECTANGLE, {
      x: CX, y, w: 0.12, h: 1.15,
      fill: { color: fx.color }, line: { color: fx.color }
    });
    // 内容
    const box = s.addShape(pres.shapes.ROUNDED_RECTANGLE, {
      x: CX + 0.25, y, w: CW - 0.25, h: 1.15,
      fill: { color: "FFFFFF" }, line: { color: C.moss, width: 0.5 }
    });
    box.addText(fx.icon + "  " + fx.title, {
      x: 0.2, y: 0.1, w: CW - 0.6, h: 0.38,
      fontSize: 14, bold: true, color: C.ink, fontFace: "SimSun"
    });
    box.addText("问题：" + fx.desc, {
      x: 0.2, y: 0.5, w: CW - 0.6, h: 0.28,
      fontSize: 10, color: C.seal, autoFit: false, fit: "none"
    });
    box.addText("修复：" + fx.fix, {
      x: 0.2, y: 0.78, w: CW - 0.6, h: 0.32,
      fontSize: 10, color: C.forest, autoFit: false, fit: "none"
    });
  });

  s.render();
}

// ============================================================
// SLIDE 10: Summary & Thank You 总结
// ============================================================
{
  const s = pres.addSlide();
  s.background = { color: C.forest };

  // 装饰色带
  s.addShape(pres.shapes.RECTANGLE, {
    x: 0, y: SLIDE_H - 0.06, w: SLIDE_W, h: 0.06,
    fill: { color: C.seal }, line: { color: C.seal }
  });

  // 朱砂印章
  const seal = s.addShape(pres.shapes.ROUNDED_RECTANGLE, {
    x: CENTER_X - 0.5, y: 0.8, w: 1.0, h: 1.0,
    fill: { color: C.seal }, line: { color: C.seal }
  });
  seal.addText("完", {
    x: 0, y: 0, w: 1.0, h: 1.0,
    fontSize: 32, bold: true, color: C.cream, align: "center", valign: "middle",
    fontFace: "SimSun"
  });

  // 主标题
  s.addText("观 天 · 拈 花", {
    x: CX, y: 2.1, w: CW, h: 1.1,
    fontSize: 52, bold: true, color: C.cream, align: "center",
    fontFace: "SimSun", charSpacing: 20
  });
  s.addText("Weather + Mood Poetry", {
    x: CX, y: 3.15, w: CW, h: 0.5,
    fontSize: 18, color: C.moss, align: "center", italic: true, charSpacing: 4
  });

  // 总结三点
  const summary = [
    "✓  前后端分离架构 · Vue + Spring Boot 联调通过",
    "✓  双系统并行 · 观天查天气 · 拈花读诗句",
    "✓  禅院古典视觉 · 宣纸竹影 · 朱砂点缀",
  ];
  summary.forEach((line, i) => {
    s.addText(line, {
      x: CX, y: 3.8 + i * 0.35, w: CW, h: 0.32,
      fontSize: 12, color: C.sage, align: "center", fontFace: "SimSun", autoFit: false, fit: "none"
    });
  });

  s.addText("谢  谢", {
    x: CX, y: 4.95, w: CW, h: 0.55,
    fontSize: 26, color: C.cream, align: "center",
    fontFace: "SimSun", charSpacing: 16
  });

  s.render();
}

// ============================================================
// SAVE
// ============================================================
pres.writeFile({ fileName: "竹林禅院_观天小筑.pptx" })
  .then(() => console.log("PPT 生成成功: 竹林禅院_观天小筑.pptx"))
  .catch(e => console.error("生成失败:", e));
