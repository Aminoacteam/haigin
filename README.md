# 海境市 Haimgim · 官方文旅宣传门户

> **山拥水绕 · 静湖听岚**  
> 本项目为虚构城市 **「海境市（Haimgim，古称霍伊肯 Hoikim）」** 的沉浸式官方旅游局风格宣传网站，基于 [阿米诺斯 Wiki](https://aminoacwiki.miraheze.org/wiki/%E6%B5%B7%E5%A2%83%E5%B8%82) 与 [Fandom Wiki](https://aminoac.fandom.com/zh/wiki/%E4%B8%BB%E9%A1%B5) 的世界观设定进行艺术化演绎。
>
> **声明**：本站内容为虚构城市艺术创作。

---

## 快速预览

项目采用**零构建原生模块化架构**，结构清晰且支持直接双击 `index.html`（`file://` 协议无跨域限制）：
- `index.html`：纯净语义化 HTML 页面结构
- `assets/css/`：4 个拆分样式表（基础变量与字体 / 导航与首屏 / 主体章节 / 弹窗与响应式）
- `assets/js/`：5 个拆分脚本模块（数据与状态 / 四语引擎 / 交互功能 / 动效编排 / 启动入口）
- `assets/i18n/`：四语字典与待译清单；`assets/fonts/`：本地字体；`assets/images/`：写实摄影素材

### 方式一：直接打开
在浏览器中直接双击打开 `index.html` 即可体验全部核心功能与动效。

### 方式二：本地静态服务（推荐，体验完整字体与资源加载）
```bash
# 使用 Node
npx serve .

# 或使用 Python 3
python -m http.server 8080
```
打开浏览器访问控制台提示的本地地址即可。

---

## 核心特性与动效亮点

### 1. Parallax Reloading 开屏与章节重载视差转场
- **首次进入 / 点击重播**：`2.1s` 定制载入过场，包含 `00% → 100%` 进度计数、海境市徽章（伊巴什山盆、静湖波纹、白鹭、风毛菊）SVG 描边渐显，三层视差幕布以 `clip-path` + `translateY` 错峰揭幕，同步驱动首屏全景从 `scale(1.12)` 缓动落回 `scale(1)`。
- **可跳过与可重播**：右上角常驻「跳过过场」按钮；导航栏、移动端抽屉与页脚均支持随时重播；点击章节锚点触发紧凑型 `1.1s` 双向视差转场。

### 2. 下滑文字显现与杂志级滚动叙事（参考 `travel-transylvania.eu`）
- **下滑逐词显现（`[data-scrub-text]`）**：内置中英混排节奏切分器，导语与城市正文绑定滚动进度从 `opacity: 0.16 → 1` 逐词点亮。
- **大标题逐行遮罩升起（`[data-split]`）**：首屏主标题与各章节主标题随滚动从遮罩底部平滑升起。
- **丝绸幕布图片显现与图内视差（`[data-reveal-img]` / `.ip-box`）**：重点写实摄影以 `clip-path` 掀幕并轻微回缩，滚动时画面在框内柔和视差滑动。
- **极简悬浮导航栏**：无框透明悬浮、右侧链接悬浮圆点指示器（`.nav-link::before`）、章节滚动高亮追踪、极简氛围下拉切换器，以及滚动经过浅底对比章时的**自动深浅反色（`updateHeaderTone`）**。

### 3. 沉浸式交互体验
- **四语实时切换（中文 ZH / English EN / 阿米诺斯语 AM / 撒罗耶语 SL）**：顶部导航栏与移动端菜单内置四语切换器，持久化至 `localStorage`；四语全部 380 个键位（含 371 条对照文案）均已完整翻译并接入 `assets/i18n/translations.js`（留空项仍具备自动回退中文机制）。
- **昼 / 暮 / 夜三态氛围联动**：顶部下拉菜单一键切换，实时联动同机位三版首屏全景摄影淡入淡出、全站色温、虚拟气象/静湖水位/湖风状态条及环境音效音色，并持久化到 `localStorage`。
- **写实盆地交互导览图**：以自然地形浮雕底图叠合 SVG 环湖电车 `T1`、东机场快线 `AE` 及 **9 个可点击/悬停/键盘聚焦的地标节点**（含静湖与湖神庙、圣索菲亚大教堂、总督府·苏联博物馆、嶙秋园、霍伊肯古城·黄石台、成都广场、海境夜市、海境理工大学 TUH、普浸学堂与文创工坊），联动详情抽屉与分区筛选卡片。
- **Sticky Split-Screen 双路线漫游**：支持切换「48 小时海境经典漫游（6 站）」与「霍伊肯古都与学术秘境 1 日深行（4 站）」，左侧画幅粘性锁定并随右侧章节滚动切换景深与海拔坐标。
- **四季节庆与风物画廊**：契合「10–3 月降水集中、4–9 月晴朗少雨」设定的四季日历 + 支持 `scroll-snap` 与按钮控制的 6 款美食伴手礼横向画廊。
- **站内搜索与世界观彩蛋**：点击搜索图标或按 `Ctrl/Cmd + K`，检索全站地标与风物；输入 `霍伊肯`、`黄石台`、`巴甫洛夫`、`TUH`、`成都`、`GinjUh`、`阿米诺斯` 等关键词可解锁隐藏档案卡片。
- **丝路中亚纯音乐 BGM（CC0 公共领域）**：默认静音，点击顶部音量按钮循环播放本地 `assets/audio/haimgim-bgm.mp3`（手鼓、弹拨弦乐与丝路管弦纯音乐，CC0 1.0 授权），支持平滑淡入淡出并随昼/暮/夜微调音量。
- **实体手作交互与好玩机制**：
  - **罗盘指针准星**：桌面端跟随指针旋转方向，悬停地标/按钮时化作朱砂汉字印章提示（`探` / `阅` / `戳` / `摇` / `票`）。
  - **海境集章护照（0/9）**：9 处地标均配独立定制 SVG 纪念戳，盖章带弹性砸印动效与低频木戳音效；集满 3 枚解锁「霍伊肯秘境荣誉通行印」，支持导出 `Haimgim-Passport.txt`。
  - **机械翻牌发车时刻板 & 实体撕票打孔**：复古车站发车牌展示 `AE / T1 / F2 / H1` 班次，通票弹窗支持真实「咔嚓验票打孔」盖下 `验讫 · VERIFIED` 红戳。
  - **湖神庙 · 今日漫游签（Omikuji）**：点击摇签筒随机抽出竖排纸签（大吉/上吉/秘签等），推荐今日落脚点与茶食并一键跳转地标档案。
- **个人集章行记与电子折页**：支持预览并打印三折页《海境 48 小时漫游折页》，以及一键导出 `Haimgim-Passport.txt`。

---

## 视觉色板（参考 `dorokyo.info`）

默认采用瀞峡式**深翠墨绿 × 白泥清白**作为核心氛围，并在「48 小时主题漫游」穿插白泥清岚浅底对比章：

| 氛围态 | 主画布 `--bg` | 抬升层 `--bg-elev` | 卡片面 `--surface` | 主强调色 `--accent` | 暖色点缀 `--accent-warm` |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **昼 · 瀞岚清翠（默认）** | `#E3EAE5` | `#D7E1DB` | `#F0F4F0` | `#1C695E` | `#9A6E2A` |
| **白泥清岚对比章** | `#F3F1EA` | `#F3F1EA` | `#FAF9F4` | `#1B665C` | `#9A6E2A` |
| **暮 · 紫盆落霞** | `#1A161F` | `#231D2A` | `#2B2433` | `#E2A35C` | `#D07264` |
| **夜 · 静湖灯火** | `#0B141A` | `#111E26` | `#172731` | `#DFB06A` | `#62BAB2` |

字体组合（全部接入本地 `assets/fonts/`）：
- `I.鋼筆鶴體.ttf`（`Haigim-CranePen`）：主标题、章节大标题、品牌字标与下滑诗意宣言
- `杨任东竹石体-Regular.ttf`（`Haigim-Zhushi`）：全站手账正文、卡片导语、路线与签文（兼作简体回退）
- `王漢宗鋼筆行楷繁.ttf`（`Haigim-Xingkai`）：竖排诗句、朱砂印章、御神签签级与罗盘悬停汉字
- `Note-Script-Regular / SemiBold`（`Haigim-NoteScript`）：英文手写副标、导航拉丁名 `Haimgim` 与地标副题
- `Aidian-SignatureTi-Marker-pen-Medium`（`Haigim-Marker`）：首屏马克笔签名副题与页脚超大艺术签名
- `BirthdayCard`（`Haigim-Postcard`）：集章护照页眉与实体车票标题
- `Space Mono`：铁道发车牌数字与坐标编号

---

## 目录结构与视觉素材清单

```text
haigim/
├── index.html                  # 纯净语义化 HTML 页面结构
├── README.md                   # 项目说明文档
└── assets/
    ├── css/
    │   ├── base.css            # @font-face、色板变量（昼/暮/夜）、排版与基础组件
    │   ├── layout.css          # 开屏 Preloader、悬浮导航与下拉器、全屏 Hero 与实时条
    │   ├── sections.css        # 城志/发车牌/通票、盆地地形图、48h 路线、四季抽签、页脚
    │   └── dialogs.css         # 原生 <dialog> 抽屉、集章护照、打孔车票、Toast 与响应式
    ├── js/
    │   ├── data.js             # 地标、路线、四季、签文、风物、彩蛋与全局状态
    │   ├── i18n.js             # 四语切换引擎（ZH / EN / AM / SL，空词条回退中文）
    │   ├── features.js         # 集章护照、Web Audio 音效、地图、路线、抽签、搜索与通票
    │   ├── motion.js           # 拆分显现、罗盘指针、导航反色、开屏转场、GSAP + Lenis
    │   └── main.js             # 弹窗管理、快捷键与启动入口 boot()
    ├── audio/
    │   ├── haimgim-bgm.mp3     # CC0 1.0 丝路中亚风纯音乐 BGM（已响度标准化与平滑循环处理）
    │   └── LICENSE.txt         # CC0 1.0 音频来源与授权说明
    ├── fonts/                  # 7 套本地手写与钢笔体字体文件
    ├── i18n/
    │   ├── translations.js     # 四语完整字典（ZH / EN / AM / SL 全部译齐）
    │   └── 待译文本清单_阿米诺斯语_撒罗耶语.md  # 四语文案对照清单
    └── images/                 # 全套 20 张清新通透杂志风光与风物摄影（Nano Banana 生成）
        ├── hero-day.jpg        # [16:9] 首屏·昼 紫色盆地与静湖全景
        ├── hero-dusk.jpg       # [16:9] 首屏·暮 同机位落霞全景
        ├── hero-night.jpg      # [16:9] 首屏·夜 同机位灯火与夜航渡轮
        ├── overview-lake.jpg   # [4:3]  静湖晨岚、木构茶肆与白鹭
        ├── map-basin-bg.jpg    # [16:9] 紫色盆地俯视自然地形浮雕底图
        ├── lm-lake-temple.jpg  # [4:3]  静湖与湖神庙清晨掠水白鹭
        ├── lm-sophia.jpg       # [4:3]  圣索菲亚大教堂五洋葱穹顶
        ├── lm-museum.jpg       # [4:3]  总督府 · 苏联博物馆古典柱廊
        ├── lm-linqiu.jpg       # [4:3]  嶙秋园紫砂岩叠石与秋枫回廊
        ├── lm-hoikim.jpg       # [4:3]  霍伊肯古城·黄石台丝路遗址保护区
        ├── lm-chengdu-sq.jpg   # [4:3]  成都广场黄昏镜面喷泉与街廊
        ├── lm-night-market.jpg # [4:3]  海境夜市蓝调暖灯与炭火食摊
        ├── lm-tuh.jpg          # [4:3]  海境理工大学 (TUH) 1923 黑白校舍
        ├── lm-pujin.jpg        # [4:3]  普浸学堂与红砖锯齿屋顶文创工坊
        ├── sp-silverfish.jpg   # [4:3]  静湖银鱼砂锅
        ├── sp-tea-cake.jpg     # [4:3]  风毛菊蜜茶与俄式蜂蜜千层糕
        ├── sp-melon.jpg        # [4:3]  紫色盆地日晒蜜瓜
        ├── sp-skewers.jpg      # [4:3]  阿米诺斯 × 蓉城花椒烤串
        ├── sp-celadon.jpg      # [4:3]  白鹭青瓷手绘茶杯
        └── sp-scarf.jpg        # [4:3]  霍伊肯古地图真丝方巾
```

> **素材状态**：全站 20 处写实摄影位（5 张全景底图 + 9 处地标 + 6 款风物伴手礼）均已配齐独立实拍风格原图，不再依赖全景裁切。

---

## 技术栈与无障碍支持

- **动效与滚动**：GSAP 3.12 + ScrollTrigger + Lenis 平滑滚动（CDN 引入，离线或加载失败时自动降级，绝不阻塞页面展示）。
- **性能优化**：所有视差与显现动画均仅操作 GPU 合成属性（`transform`、`opacity`、`clip-path`、`stroke-dashoffset`）；顶部进度条优先使用原生 CSS Scroll-Driven Animation（`animation-timeline: scroll(root)`）。
- **现代原生组件**：所有模态框与侧滑抽屉均使用原生 `<dialog>`（支持 `closedby="any"` 及外部点击兼容回退、`overscroll-behavior: contain` 隔离背景滚动、`@starting-style` 离散过渡），指南手风琴使用互斥 `<details name="visitor-guide">`。
- **无障碍与多端适配**：完整支持 `prefers-reduced-motion`（自动跳过开屏幕布并关闭滚动视差）、移动端自动减弱视差幅度与禁用桌面端指针倾斜、实时快讯条配备独立「暂停/继续」按钮、键盘焦点可见与跳转主内容 Skip Link。

---

## 协议（License）

- 本项目源码与文档采用 **[MIT + NO CLAUDE License (MITNC-1.0)](LICENSE)**（`SPDX-License-Identifier: LicenseRef-MITNC-1.0`），详见根目录 `LICENSE` 文件。
- 背景纯音乐 `assets/audio/haimgim-bgm.mp3` 保留其原始 **CC0 1.0 Universal** 公共领域授权，详见 `assets/audio/LICENSE.txt`。
- 本地内嵌字体 `assets/fonts/` 中部分英文手写/签名体（`Aidian-SignatureTi`、`BirthdayCard`、`Note-Script`）仅限**非商用**展示与学习使用，版权归原字体作者所有；如需商业用途请替换为商用授权字体或向原作者另行获取授权。
