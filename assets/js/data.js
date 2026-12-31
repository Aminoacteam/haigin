/* ============================================================================
   海境市 Haimgim · 城市数据、全局状态与基础工具（assets/js/data.js）
   ----------------------------------------------------------------------------
   ASSET_REPLACEMENT_MANIFEST · 写实摄影素材状态清单（assets/images/）
   [已全部接入独立 Nano Banana 写实摄影 · 20 / 20 张完备]
   全景与底图 (5): hero-day.jpg / hero-dusk.jpg / hero-night.jpg / overview-lake.jpg / map-basin-bg.jpg
   地标实景 (9):   lm-lake-temple.jpg / lm-sophia.jpg / lm-museum.jpg / lm-linqiu.jpg / lm-hoikim.jpg /
                   lm-chengdu-sq.jpg / lm-night-market.jpg / lm-tuh.jpg / lm-pujin.jpg
   美食风物 (6):   sp-silverfish.jpg / sp-tea-cake.jpg / sp-melon.jpg / sp-skewers.jpg / sp-celadon.jpg / sp-scarf.jpg
   ============================================================================ */
(function (H) {
  'use strict';

  const ATMOSPHERES = {
    day: { short: 'DAY / 昼', label: '晴岚·昼', time: '10:24', temp: '18°C', lake: 'GINJUH 312.4M · 2级东南风', rain: '降水 15%', caption: '晴岚照彻紫色盆地，静湖白鹭成行' },
    dusk: { short: 'DUSK / 暮', label: '落霞·暮', time: '18:08', temp: '14°C', lake: 'GINJUH 312.5M · 3级湖风', rain: '降水 32%', caption: '落日熔金染透伊巴什山脉与教堂穹顶' },
    night: { short: 'NIGHT / 夜', label: '灯火·夜', time: '21:16', temp: '10°C', lake: 'GINJUH 312.6M · 夜雾轻纱', rain: '降水 45%', caption: '夜航渡轮划开静湖倒影，夜市烟火正暖' }
  };

  const LANDMARKS = [
    {
      id: 'lake-temple', frame: 'HG-01', seal: '静湖<br>水印', stampMotif: 'egret',
      name: '静湖与湖神庙', alias: 'Lake GinjUh · 水脉源头',
      district: 'oldtown', districtLabel: '老城区', x: 345, y: 322,
      hours: '06:30–21:00', transit: '东机场快线 36 分钟 · F2 码头直达', stay: '2–3 小时',
      photo: { src: 'assets/images/lm-lake-temple.jpg', pos: '50% 50%', origin: '50% 50%', scale: 1 },
      excerpt: '盆地中心内陆大湖，多条山间河流汇入；南岸湖神庙古檐映水，清晨常见白鹭低飞。',
      history: '静湖在古术伊语中称为 GinjUh，自公元前人类聚居起便支撑起紫色盆地的灌溉、渔业与茶肆生活。湖神庙见证了撒罗耶王城霍伊肯的祭水礼俗。',
      tips: '清晨 07:30 前抵达南岸木栈道，可拍到圣索菲亚穹顶与薄雾白鹭同框；请勿垂钓投喂。'
    },
    {
      id: 'sophia', frame: 'HG-02', seal: '金顶<br>晨钟', stampMotif: 'dome',
      name: '圣索菲亚大教堂', alias: 'St. Sophia · 俄统时期地标',
      district: 'oldtown', districtLabel: '老城区', x: 416, y: 178,
      hours: '08:30–18:30（修缮期南殿照常）', transit: '环湖电车 T1 教堂站 · 机场快线 34 分钟', stay: '1.5 小时',
      photo: { src: 'assets/images/lm-sophia.jpg', pos: '50% 50%', origin: '50% 50%', scale: 1 },
      excerpt: '层叠洋葱穹顶矗立于静湖北岸高坡，晨钟暮鼓之间串联欧亚建筑史与海境城市天际线。',
      history: '落成于俄统时期，是海境作为中亚战略交通要道的历史缩影，穹顶彩绘融合了东正经典与本地风毛菊花卉纹样。',
      tips: '2027 年 1–2 月北钟楼修缮暂停登塔，主祈祷厅与南回廊免预约开放。'
    },
    {
      id: 'museum', frame: 'HG-03', seal: '总督<br>旧档', stampMotif: 'pillar',
      name: '总督府 · 苏联博物馆', alias: 'Former Governor Residence',
      district: 'oldtown', districtLabel: '老城区', x: 312, y: 206,
      hours: '09:00–17:30（周一闭馆）', transit: 'F2 渡轮总督府码头 · 步行 4 分钟', stay: '2 小时',
      photo: { src: 'assets/images/lm-museum.jpg', pos: '50% 50%', origin: '50% 50%', scale: 1 },
      excerpt: '百年古典柱廊建筑，馆内收藏术伊陪都陶器、霍伊肯王城图与二十世纪海境现代建设档案。',
      history: '原为俄统时期海境总督府，联邦成立后改建为苏联博物馆与城市史展厅，完整记录从撒罗耶时期到工业化进程的演进。',
      tips: '二楼西翼展厅设「阿格里希与撒罗耶古史」专柜；凭 Haimgim Pass 可免排队换票。'
    },
    {
      id: 'linqiu', frame: 'HG-04', seal: '嶙秋<br>红枫', stampMotif: 'maple',
      name: '嶙秋园', alias: 'Linqiu Garden · 紫砂山水',
      district: 'basin', districtLabel: '住宅与盆地', x: 232, y: 314,
      hours: '07:00–19:30', transit: '环湖电车 T1 嶙秋园站 · 步行 6 分钟', stay: '1.5–2 小时',
      photo: { src: 'assets/images/lm-linqiu.jpg', pos: '50% 50%', origin: '50% 50%', scale: 1 },
      excerpt: '依盆地西南缘紫红砂岩台地而筑的古典园林，秋日层林尽染，亭台回廊可远望伊巴什山脉。',
      history: '融合东方叠石理水与盆地本地紫砂岩假山技艺，毗邻传统四合院民居区，是当地人假日品茶听曲的去处。',
      tips: '10 月中下旬枫红最盛，园内「听雨轩」茶肆的桂花风毛菊蜜茶极易售罄。'
    },
    {
      id: 'hoikim', frame: 'HG-05', seal: '黄石<br>古台', stampMotif: 'terrace',
      name: '霍伊肯古城 · 黄石台', alias: 'Jonsteigh · 首个丝路遗址保护区',
      district: 'heritage', districtLabel: '丝路古都', x: 218, y: 148,
      hours: '08:30–18:00', transit: '遗址专线 H1 · 25 分钟', stay: '2 小时',
      photo: { src: 'assets/images/lm-hoikim.jpg', pos: '50% 52%', origin: '50% 52%', scale: 1 },
      excerpt: '撒罗耶国古都遗址，核心祭祀高台「黄石台（Jonsteigh）」始建于公元前100年至公元后800年间。',
      history: '2008 年定为国家级文化遗产，2012 年成为阿米诺斯首个丝路遗址保护区，现存古术伊、波斯、汉唐营造斗拱与辽蒙金元叠压遗存。',
      tips: '遗址区开阔晴朗，建议午后 15:30 顺光拍摄黄石台夯土阶梯与远方伊巴什山脉。'
    },
    {
      id: 'chengdu-sq', frame: 'HG-06', seal: '蓉海<br>友城', stampMotif: 'plaza',
      name: '成都广场', alias: 'ChernDu Guanggnahc · 商区核心',
      district: 'commercial', districtLabel: '商业区', x: 524, y: 248,
      hours: '全天开放（商圈 10:00–22:00）', transit: '海境东机场快线 AE 终点直达 · 36 分钟', stay: '1–2 小时',
      photo: { src: 'assets/images/lm-chengdu-sq.jpg', pos: '50% 50%', origin: '50% 50%', scale: 1 },
      excerpt: '海境最具活力的现代商业中心广场，以姊妹城市「成都」命名，见证两城跨山越水的患难情谊。',
      history: '二十世纪成都与海境结为友好城市，大批海境市民假日赴蓉度假；特殊时期成都驰援大量医疗物资，海境遂将中心广场命名为成都广场。',
      tips: '周五傍晚喷泉广场常有撒罗耶古乐与川剧跨界快闪，也是步入海境夜市的起点。'
    },
    {
      id: 'night-market', frame: 'HG-07', seal: '夜市<br>灯火', stampMotif: 'lantern',
      name: '海境夜市', alias: 'Haimgim Bazaar · 夜间客厅',
      district: 'commercial', districtLabel: '商业区', x: 508, y: 318,
      hours: '17:30–00:30', transit: '成都广场南口步行 7 分钟', stay: '2 小时',
      photo: { src: 'assets/images/lm-night-market.jpg', pos: '50% 50%', origin: '50% 50%', scale: 1 },
      excerpt: '三百余摊位绵延老商业街，融合阿米诺斯炭烤、蓉城花椒风味与铜器织毯手工艺。',
      history: '自霍伊肯古市集延续至今，是海境最鲜活的市民夜间客厅，亦常可见大学城学生与老城手艺人交流。',
      tips: '19:30–21:00 最为热闹；推荐逛完食摊再折入西巷挑选白鹭青瓷与古地图丝巾。'
    },
    {
      id: 'tuh', frame: 'HG-08', seal: '求实<br>一九二三', stampMotif: 'gear',
      name: '海境理工大学 (TUH)', alias: 'The Technology University of Haigin',
      district: 'university', districtLabel: '大学城区', x: 444, y: 366,
      hours: '08:00–21:00（校史馆至 17:00）', transit: '东机场快线 TUH 站 · 28 分钟', stay: '2 小时',
      photo: { src: 'assets/images/lm-tuh.jpg', pos: '50% 50%', origin: '50% 50%', scale: 1 },
      excerpt: '1923 年创办的理工名校，代表色黑白极简克制，拥有 98.34 万册藏书与校内博物馆。',
      history: '前身为巴甫洛夫学生阿列克谢·阿多尔夫维奇·费舍创办的海境公学社，1923 年获苏联扶持升格公立大学，校训「求实创新（Nixgnuach Ishuiq）」。',
      tips: '五月第一周日校庆期间开放机械与生物史特展，校园周边旧书铺值得慢逛。'
    },
    {
      id: 'pujin', frame: 'HG-09', seal: '普浸<br>版画', stampMotif: 'press',
      name: '普浸学堂与文创工坊', alias: 'Pujin Academy · 锯齿厂房',
      district: 'industry', districtLabel: '工业文创', x: 596, y: 182,
      hours: '09:30–18:00', transit: '东机场快线工业园站 · 步行 10 分钟', stay: '1.5 小时',
      photo: { src: 'assets/images/lm-pujin.jpg', pos: '50% 50%', origin: '50% 50%', scale: 1 },
      excerpt: '昔日纺织机械老厂房与静谧书院相邻，经城市更新化作设计书店、咖啡烘焙与版画工坊。',
      history: '依托盆地水力与东向交通走廊发展起的制造工业区，如今保留红砖锯齿屋顶并引入青年艺术驻留计划。',
      tips: '适合返程赶往海境东机场前慢逛，每周六下午开放游客亲手拓印风毛菊明信片。'
    }
  ];

  const ROUTES = {
    classic48h: [
      { stop: '01', day: 'DAY 1 · 08:30', title: '静湖晨岚与湖神庙', elev: 'ELEV. 314M', transit: '距成都广场 12MIN', landmarkId: 'lake-temple', desc: '在城市苏醒前踏上静湖（GinjUh）南岸木栈道。晨雾贴着湖面缓慢散开，白鹭掠过湖神庙飞檐，一碗热腾腾的茶肆米粥开启 48 小时旅程。', tip: '10–3 月雨季湖畔晨风偏凉，请备轻便防风外套与长柄透明伞。' },
      { stop: '02', day: 'DAY 1 · 11:00', title: '总督府 · 苏联博物馆', elev: 'ELEV. 328M', transit: '渡轮 F2 · 15MIN', landmarkId: 'museum', desc: '乘观光渡轮横渡至西岸码头，步入总督府古典柱廊。从公元前聚居遗存到撒罗耶国君阿格里希与近现代海境建设，一馆读懂两千年变迁。', tip: '二楼中厅可领取多语种折页，别忘了在出口盖一枚「总督旧档」印章。' },
      { stop: '03', day: 'DAY 1 · 15:00', title: '圣索菲亚大教堂穹顶光影', elev: 'ELEV. 342M', transit: '步行 10MIN', landmarkId: 'sophia', desc: '午后斜阳最适合拜访圣索菲亚大教堂。高耸洋葱穹顶与室内风毛菊纹样彩绘相映成趣，窗棂落下的光束正斜洒在胡桃木长椅上。', tip: '北钟楼修缮期间建议沿南侧草坪拍摄完整五穹顶对称轮廓。' },
      { stop: '04', day: 'DAY 1 · 19:00', title: '成都广场与海境夜市烟火', elev: 'ELEV. 320M', transit: '电车 T1 · 18MIN', landmarkId: 'night-market', desc: '夜幕落下的商业区最为鲜活。从成都广场（ChernDu Guanggnahc）喷泉步入海境夜市，让花椒香气、炭烤孜然与手工铜铃声填满整个夜晚。', tip: '西巷老字号蜂蜜千层糕与白鹭青瓷作坊营业至 23:00。' },
      { stop: '05', day: 'DAY 2 · 09:30', title: '海境理工大学 (TUH) 百年漫步', elev: 'ELEV. 336M', transit: '电车 T1 · 14MIN', landmarkId: 'tuh', desc: '走进黑白代表色构筑的极简校园，重温巴甫洛夫学生创办海境公学社的往事。穿过 98.34 万册藏书的图书馆与校内博物馆，听见「求实创新」的回声。', tip: '校门东侧旧书铺常能淘到上世纪俄阿双语老地图明信片。' },
      { stop: '06', day: 'DAY 2 · 15:30', title: '嶙秋园茶肆落日', elev: 'ELEV. 388M', transit: '电车 T1 · 20MIN', landmarkId: 'linqiu', desc: '旅程收官于盆地西南坡的嶙秋园。在紫砂岩假山与红叶回廊之间点一壶风毛菊蜜茶，远眺伊巴什山脉把夕阳缓缓收进云层。', tip: '返程乘 T1 换乘 AE 快线，约 42 分钟抵达海境东机场。' }
    ],
    hoikim1d: [
      { stop: '01', day: '09:00', title: '霍伊肯古城 · 黄石台丝路遗址', elev: 'ELEV. 362M', transit: '专线 H1 · 起站', landmarkId: 'hoikim', desc: '踏入阿米诺斯首个丝路遗址保护区，登临公元前 100 年至公元后 800 年营建的撒罗耶祭祀高台「黄石台（Jonsteigh）」，细看波斯夯土与东土大唐斗拱营造法留痕。', tip: '保护区木栈道沿黄石台外缘绕行，上午顺光视野最澄澈。' },
      { stop: '02', day: '11:30', title: '总督府 · 霍伊肯古史专展', elev: 'ELEV. 328M', transit: '电车 T1 · 20MIN', landmarkId: 'museum', desc: '回到静湖北岸苏联博物馆，对照刚刚走过的黄石台遗址，细读撒罗耶国君阿格里希时代钱币、EXV-T01 大枓复原模型与历任市长年表。', tip: '在站内搜索框输入「霍伊肯」或「黄石台」可查看本馆隐藏档案。' },
      { stop: '03', day: '14:30', title: 'TUH 校史馆与四语课堂遗珍', elev: 'ELEV. 336M', transit: '电车 T1 · 18MIN', landmarkId: 'tuh', desc: '查阅 1923 年建校档案与俄语、阿米诺斯语、撒罗耶语、汉语四语授课年表，体会盆地重镇如何成长为跨文明学术枢纽。', tip: '校内博物馆二楼设有 1945 年序才艾伦联合校区成立文献展柜。' },
      { stop: '04', day: '16:30', title: '普浸学堂与工业版画廊', elev: 'ELEV. 355M', transit: '快线 1 站 · 10MIN', landmarkId: 'pujin', desc: '在静谧书院与改造后的纺织老厂房之间结束古今对话，亲手拓印一张紫色盆地地形版画作为旅程注脚。', tip: '工坊每周六下午开放游客亲手拓印风毛菊徽章明信片体验。' }
    ]
  };

  const SEASONS = {
    spring: {
      desc: '4–5 月伊巴什山脉融雪化岚，雨季刚歇，天空澄澈明朗（14–22°C）。盆地边缘风毛菊盛开，海境理工大学迎五月校庆。',
      festivals: [
        { date: '04 月中旬', title: '风毛菊花朝茶会', desc: '老城区湖畔茶肆联动推出春茶与蜜渍风毛菊茶点。' },
        { date: '05 月首周日', title: 'TUH 校庆开放日', desc: '校史馆与机械/生物博物馆全年最大规模向游客开放。' },
        { date: '05 月下旬', title: '白鹭归湖摄影周', desc: '静湖生态观鸟台设长焦共享点位与自然导师导览。' }
      ]
    },
    summer: {
      desc: '6–8 月进入相对干旱晴朗期，午后可达 35°C。早晚湖风清凉，紫色盆地高产甜瓜与小麦迎来丰收。',
      festivals: [
        { date: '06 月下旬', title: '紫色盆地瓜果市集', desc: '成都广场周边汇聚各地农户现摘日晒蜜瓜与蜂蜜。' },
        { date: '07 月中旬', title: '静湖夏夜消暑音乐会', desc: '老城渡轮码头举行撒罗耶弦乐与爵士融合演出。' },
        { date: '08 月初', title: '蓉城—海境美食周', desc: '成都广场联合夜市推出限时川味花椒×阿米诺斯烤串快闪。' }
      ]
    },
    autumn: {
      desc: '9 月天高气爽，10 月起降水回归，盆地披上薄雾与绯红秋色（12–21°C）。嶙秋园进入全年最富诗意的赏枫期。',
      festivals: [
        { date: '09 月下旬', title: '霍伊肯古乐雅集', desc: '总督府前庭复原撒罗耶宫廷鼓乐与吟诵诗会。' },
        { date: '10 月中旬', title: '嶙秋园红叶夜游', desc: '园林廊道开启暖金地灯，听雨轩延长茶歇至 21:00。' },
        { date: '11 月初', title: '紫盆版画与设计展', desc: '普浸学堂与工业文创工坊同步启幕。' }
      ]
    },
    winter: {
      desc: '12–3 月受山脉挡风少有极端寒潮（4–12°C），但为全年降水集中期。烟雨笼罩湖神庙与洋葱穹顶，最宜围炉听雨。',
      festivals: [
        { date: '12–02 月', title: '静湖烟雨白鹭灯会', desc: '周末湖面点亮百盏手工灯笼，渡轮加开夜航赏灯专列。' },
        { date: '01 月中旬', title: '老城围炉茶肆节', desc: '18 家百年木构茶肆推出桂皮蜜茶与暖胃银鱼锅。' },
        { date: '02 月下旬', title: '早春祈雨古礼展演', desc: '湖神庙南岸举行非遗木偶戏与传统水灯祈福活动。' }
      ]
    }
  };

  const OMIKUJI = [
    { rank: '大吉', title: '静湖听鹭签', poem: '晨岚未散先临水，两只白鹭引归舟。莫贪睡懒觉，南岸木阶头一碗滚烫银鱼汤正候君来。', meta: '吉时 07:30 · 宜配：静湖银鱼砂锅', target: 'lake-temple' },
    { rank: '上吉', title: '嶙秋煮茶签', poem: '紫砂叠石映斜阳，风毛菊落蜂蜜香。午后宜在听雨轩占一扇木窗，把时间留给一片红枫。', meta: '吉时 15:40 · 宜配：风毛菊蜜茶与千层糕', target: 'linqiu' },
    { rank: '秘签', title: '霍伊肯风起签', poem: '千年黄石藏唐韵，丝路长风吹紫盆。今日有考古缘分，去黄石台看一眼公元前的台阶吧。', meta: '吉时 10:15 · 宜带：草帽与长焦镜头', target: 'hoikim' },
    { rank: '中吉', title: '夜市遇椒签', poem: '成都广场华灯起，青花椒香满老街。别急着回旅馆，夜市北街第 18 摊的炭火刚到正好。', meta: '吉时 20:00 · 宜配：花椒孜然羊排串', target: 'night-market' },
    { rank: '吉', title: '求实林荫签', poem: '黑白楼影落秋叶，九十八万卷书静。宜赴海境理工逛一逛 1923 年老阶梯，顺手淘张旧明信片。', meta: '吉时 14:00 · 宜访：TUH 校史博物馆', target: 'tuh' },
    { rank: '上吉', title: '锯齿拓印签', poem: '红砖旧厂换新墨，一纸山川印掌中。返程前去普浸学堂喝杯手冲，拓一张海境地形版画。', meta: '吉时 16:20 · 宜购：手印风毛菊明信片', target: 'pujin' }
  ];

  const SPECIALTIES = [
    { kind: 'OLD TOWN · 暖食', title: '静湖银鱼砂锅', desc: '取清澄山泉与静湖鲜嫩银鱼，佐紫盆嫩姜与少许胡椒慢炖，汤色奶白、鲜而不腥。', where: '老城区南岸茶肆 · 湖神庙巷', photo: { src: 'assets/images/sp-silverfish.jpg', pos: '50% 50%', origin: '50% 50%', scale: 1 } },
    { kind: 'TEAHOUSE · 茶点', title: '风毛菊蜜茶 · 蜂蜜千层糕', desc: '海境市花风毛菊花蕾配山地百花蜜，搭配俄统时期传承下来的八层松软蜂蜜蛋糕。', where: '嶙秋园听雨轩 · 圣索菲亚咖啡厅', photo: { src: 'assets/images/sp-tea-cake.jpg', pos: '50% 50%', origin: '50% 50%', scale: 1 } },
    { kind: 'HARVEST · 瓜果', title: '紫色盆地日晒蜜瓜', desc: '生长于富含磷钾的紫红色砂岩冲积土，生长季充足日照令瓜肉绵密清甜、果香浓郁。', where: '成都广场早市 · 6–9 月限定', photo: { src: 'assets/images/sp-melon.jpg', pos: '50% 50%', origin: '50% 50%', scale: 1 } },
    { kind: 'BAZAAR · 夜市', title: '阿米诺斯 × 蓉城花椒烤串', desc: '传统炭烤羊排与成都姊妹城传入的青花椒干碟碰撞，麻香微辣，夜市人气排队王。', where: '海境夜市北街第 18 摊位群', photo: { src: 'assets/images/sp-skewers.jpg', pos: '50% 50%', origin: '50% 50%', scale: 1 } },
    { kind: 'CRAFT · 瓷艺', title: '白鹭青瓷手绘茶杯', desc: '沿用本地湖泥矿釉烧制，杯身手绘掠水白鹭与淡青远山，底款印有海境微徽章。', where: '夜市西巷瓷艺坊 · 普浸学堂', photo: { src: 'assets/images/sp-celadon.jpg', pos: '50% 50%', origin: '50% 50%', scale: 1 } },
    { kind: 'SOUVENIR · 丝织', title: '霍伊肯古地图真丝方巾', desc: '按撒罗耶时期古都图样与紫色盆地等高线绘制，印有 GinjUh 与伊巴什山脉暗纹。', where: '总督府博物馆文创商店', photo: { src: 'assets/images/sp-scarf.jpg', pos: '50% 50%', origin: '50% 50%', scale: 1 } }
  ];

  const LORE_EASTER_EGGS = [
    { keys: ['霍伊肯', 'hoikim', '黄石台', 'jonsteigh', '撒罗耶', 'saloye', '阿格里希', 'aglix', '术伊', '大枓'], tag: 'ARCHIVE HK-0116 · 丝路古都密档', title: '撒罗耶王城「霍伊肯」与黄石台（Jonsteigh）', text: '《术伊演义》载海境曾为术伊二十年陪都，百国乱战时期撒罗耶国（Saloye）建都于此，名霍伊肯，首任国君阿格里希善待阿米诺斯人。核心「黄石台」始建于公元前100年至公元后800年间，融合古术伊、波斯、东土大唐营造斗拱与辽蒙金元遗存，2012 年成为阿米诺斯首个丝路遗址保护区。' },
    { keys: ['巴甫洛夫', 'pavlov', 'tuh', '1923', '海境理工', '求实创新', '费舍', 'nixgnuach'], tag: 'ARCHIVE TUH-1923 · 学术渊源', title: '海境理工大学与「求实创新」', text: 'TUH 前身系巴甫洛夫学生阿列克谢·阿多尔夫维奇·费舍创立的海境公学社，1923 年获苏联政府扶持升格公立大学。校训「求实创新（Nixgnuach Ishuiq）」，曾先后以俄语、阿米诺斯语、撒罗耶语与汉语四语授课。' },
    { keys: ['成都', 'chengdu', 'cherndu', '姐妹城市', '姊妹城市', '杭州', '南宁'], tag: 'ARCHIVE FR-CD · 友好城记', title: '成都广场 ChernDu Guanggnahc 的由来', text: '海境与同样坐落盆地的成都于二十世纪结为姊妹城市（友好城市另有杭州与南宁）。特殊时期成都驰援大量医疗物资，海境遂将商业区中心广场永久命名为「成都广场」。' },
    { keys: ['静湖', 'ginjuh', '紫色盆地', '紫色土', '海金'], tag: 'ARCHIVE GEO-312 · 盆地水脉', title: '「山拥水绕之邦」与古术伊语 GinjUh', text: '海境市标阿语 Haimgim 意为“山拥水绕之邦”。城市位于长约 200km、宽约 80km 的伊巴什山脉紫色盆地中央，中心水源静湖古称 GinjUh。' },
    { keys: ['阿米诺斯', 'aminoac', '倒放', '彩蛋', '虚构', 'wiki'], tag: 'ARCHIVE META-00 · 编者按', title: '致发现这里的漫游者', text: '海境市源自阿米诺斯联邦共和国（Aminoac Wiki）集体架空设定。本站以实体观光志、铁道票据与集章护照为灵感，将其化作一座今天就能出发的纸上之城。' }
  ];

  const PASS_DATA = {
    '24': { price: 'AM¥ 180', serial: 'HG-24H-0192', desc: '当日快闪或转机游海境轻便版。', perks: ['24h 无限次环湖电车 T1 与静湖渡轮 F2', '免预约进入湖神庙特展与总督府博物馆', '海境夜市指定合作摊位 9 折礼遇'] },
    '48': { price: 'AM¥ 298', serial: 'HG-48H-0408', desc: '最受欢迎，完美覆盖 48 小时经典漫游。', perks: ['含海境东机场快线 AE 往返各 1 次', '48h 无限次电车 T1、渡轮 F2 与 H1 遗址专线', '免预约入总督府、嶙秋园、霍伊肯遗址、TUH 校史馆', '赠《霍伊肯古地图》明信片一套'] },
    '72': { price: 'AM¥ 398', serial: 'HG-72H-0990', desc: '全盆地深度慢游与摄影旅人首选。', perks: ['含东机场快线往返 + 全网轨交渡轮 72h 无限乘', '含普浸学堂手印版画体验券 1 张', '老城区合作茶肆风毛菊蜜茶添续券'] }
  };

  function loadLang() {
    try {
      const saved = localStorage.getItem('haigim-lang');
      if (saved && ['zh', 'en', 'am', 'sl'].includes(saved)) return saved;
    } catch (e) {}
    return 'zh';
  }

  function loadStamps() {
    try {
      const raw = localStorage.getItem('haigim-stamps');
      return raw ? JSON.parse(raw) : [];
    } catch (e) {
      return [];
    }
  }

  const state = {
    lang: loadLang(),
    atmosphere: (typeof document !== 'undefined' && document.documentElement.dataset.atmosphere) || 'day',
    selectedLandmarkId: 'lake-temple',
    activeRoute: 'classic48h',
    activeSeason: 'spring',
    omikujiIdx: 0,
    stamps: loadStamps(),
    punchedPass: null,
    lenis: null,
    preloaderTl: null,
    soundOn: false,
    bgmAudio: null,
    audioCtx: null,
    soundGain: null,
    soundFilter: null
  };

  const prefersReduced = () => Boolean(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const isFinePointer = () => Boolean(window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches);

  let toastTimer = null;
  function showToast(text) {
    const el = document.getElementById('toast-msg');
    if (!el) return;
    el.textContent = text;
    el.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('is-visible'), 2600);
  }

  function buildPhotoHTML(photo, alt, eager = false) {
    const style = `--pos:${photo.pos || '50% 50%'};--origin:${photo.origin || '50% 50%'};--scale:${photo.scale || 1};`;
    return `<img class="photo-media" src="${photo.src}" alt="${alt}" style="${style}" loading="${eager ? 'eager' : 'lazy'}" decoding="async">`;
  }

  function buildStampSVG(motif, sealText) {
    const icons = {
      egret: '<path d="M22 44 Q32 30 42 40 Q52 28 60 42" fill="none" stroke="currentColor" stroke-width="2.2"/><path d="M18 54 Q40 48 62 54" fill="none" stroke="currentColor" stroke-width="1.6"/>',
      dome: '<path d="M40 16 C32 26 32 34 34 38 H46 C48 34 48 26 40 16 Z M26 38 H54 V56 H26 Z" fill="none" stroke="currentColor" stroke-width="2"/>',
      pillar: '<path d="M20 30 L40 20 L60 30 Z M26 30 V54 M35 30 V54 M45 30 V54 M54 30 V54 M22 54 H58" fill="none" stroke="currentColor" stroke-width="2"/>',
      maple: '<path d="M40 18 L45 32 L58 28 L49 40 L56 50 L42 46 L40 60 L38 46 L24 50 L31 40 L22 28 L35 32 Z" fill="none" stroke="currentColor" stroke-width="1.8"/>',
      terrace: '<path d="M18 54 H62 M24 46 H56 M30 38 H50 M35 30 H45" fill="none" stroke="currentColor" stroke-width="2.4"/>',
      plaza: '<circle cx="40" cy="40" r="14" fill="none" stroke="currentColor" stroke-width="1.8" stroke-dasharray="4 3"/><path d="M28 48 Q40 24 52 48" fill="none" stroke="currentColor" stroke-width="2"/>',
      lantern: '<rect x="30" y="24" width="20" height="28" rx="8" fill="none" stroke="currentColor" stroke-width="2"/><path d="M40 18 V24 M40 52 V60" stroke="currentColor" stroke-width="2"/>',
      gear: '<circle cx="40" cy="40" r="12" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="40" cy="40" r="4" fill="currentColor"/><path d="M40 22 V28 M40 52 V58 M22 40 H28 M52 40 H58" stroke="currentColor" stroke-width="2.4"/>',
      press: '<path d="M20 52 V34 L34 26 V34 L48 26 V34 L60 26 V52 Z" fill="none" stroke="currentColor" stroke-width="2"/>'
    };
    const clean = sealText.replace(/<br\s*\/?>/gi, '');
    return `<svg class="stamp-seal-svg" viewBox="0 0 80 80" role="img" aria-label="${clean}纪念戳">
      <circle cx="40" cy="40" r="36" fill="none" stroke="currentColor" stroke-width="2.2"/>
      <circle cx="40" cy="40" r="31" fill="none" stroke="currentColor" stroke-width="1" stroke-dasharray="2 3"/>
      ${icons[motif] || icons.egret}
    </svg>`;
  }

  H.DATA = {
    ATMOSPHERES,
    LANDMARKS,
    ROUTES,
    SEASONS,
    OMIKUJI,
    SPECIALTIES,
    LORE_EASTER_EGGS,
    PASS_DATA
  };
  H.state = state;
  H.utils = {
    prefersReduced,
    isFinePointer,
    showToast,
    buildPhotoHTML,
    buildStampSVG
  };
})(window.Haimgim = window.Haimgim || {});
