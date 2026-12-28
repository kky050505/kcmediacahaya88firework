// products.js —— 统一存放所有产品资料
const PRODUCTS = {
  "p001": {
    name: "(⼩霞光) HAPPY BOOM GLOW OF SUNSET",
    image: "images/p001.jpg",
    youtube: "https://www.youtube.com/embed/oKKi_vnZOVM?rel=0",
    video: "videos/p001.mp4",
    desc: "8 0 / 4 / 2 5",
    price: "RM 39",
    overview: [
      "Rainbow Fountain 主打多彩喷射效果，色彩层次丰富。",
      "适合生日派对、家庭聚会与晚间小型活动开场。"
    ]
  },
  "p002": {
    name: "(⼤霞光) HAPPY BOOM SUNSET BAR",
    image: "images/p002.jpg",
    video: "https://youtu.be/-Jj-x6XAviI?si=OfArhWkwY87sKHrh",
    desc: "6 0 / 4 / 2 5",
    price: "RM 55",
    overview: [
      "36 发连续升空，花型在高空依次绽放。",
      "请在空旷的户外场地燃放，保持安全距离。"
    ]
  },
  "p004": {
    name: "(⼩ 安 全)HAPPY BOOM GLORIES",
    image: "images/p004.png",
    video: "https://youtu.be/fyJ8WFRdHso?si=ab4NBJTDmZvV2DUn",
    desc: "1 0 0 / 4 / 5 0",
    price: "RM 29",
    overview: [
      "36 发连续升空，花型在高空依次绽放。",
      "请在空旷的户外场地燃放，保持安全距离。"
    ]
  },
  "p005": {
    name: "( 彩 ⾊ 棒 )HAPPY BOOM GLORIES",
    image: "images/p005.png",
    video: "https://youtu.be/Ynkg3b9hG5Y?si=BzYu8msPqUQHoUA-",
    desc: "5 0 / 2 / 2 5",
    price: "RM 28",
    overview: [
      "36 发连续升空，花型在高空依次绽放。",
      "请在空旷的户外场地燃放，保持安全距离。"
    ]
  },
  "p006": {
    name: "( 7 ⼨ 電 光 花 )HAPPY BOOM SUN SPARKLES",
    image: "images/p006.png",
    video: "https://youtu.be/hqG3LTKZ59U?si=MHjJBFh2gTMRs4J-",
    desc: "3 0 / 5 0 / 8",
    price: "RM 65",
    overview: [
      "36 发连续升空，花型在高空依次绽放。",
      "请在空旷的户外场地燃放，保持安全距离。"
    ]
  },
  "p007": {
    name: "( 1 4 ⼨ 電 光 花 )HAPPY BOOM 14 INCIBESI",
    image: "images/p007.jpg",
    video: "https://youtu.be/BNLDTh4C8eg?si=7KrZehTwFcJNDBYu",
    desc: "2 0 / 2 0 / 8",
    price: "RM 50",
    overview: [
      "36 发连续升空，花型在高空依次绽放。",
      "请在空旷的户外场地燃放，保持安全距离。"
    ]
  },
   "p014": {
    name: "( 炸 珠 ⼤ 地 花 開 )HAPPY BOOM GROUND BLOOM FLOWERS",
    image: "images/p014.png",
    video: "https://youtu.be/N_ZvxwlRfeo?si=j_WMV2M8IcsvAkLi",
    desc: "5 0 / 5 0",
    price: "RM 50",
    overview: [
      "36 发连续升空，花型在高空依次绽放。",
      "请在空旷的户外场地燃放，保持安全距离。"
    ]
  },
  "p016": {
    name: "( ⾦ ⽟ 滿 堂 )HAPPY BOOM PILI CRACKERS ( 3 MINUTES )",
    image: "images/p016.png",
    video: "https://youtu.be/uicOf7UNzRU?si=LuxRvwnh9vYjRK-j",
    desc: "6 0 / 6",
    price: "RM 28",
    overview: [
      "36 发连续升空，花型在高空依次绽放。",
      "请在空旷的户外场地燃放，保持安全距离。"
    ]
  },
  "p017": {
    name: "( ⿓ 蛋 ( ⼩ ) )HAPPY BOOM PILI CRACKERS",
    image: "images/p017.png",
    video: "https://youtu.be/JvA-RljFcgI?si=0jAeiusTd5mbSnlT",
    desc: "7 2 / 1 2 / 1 2",
    price: "RM 33",
    overview: [
      "36 发连续升空，花型在高空依次绽放。",
      "请在空旷的户外场地燃放，保持安全距离。"
    ]
  },
  "p018": {
    name: "( ⿓ 蛋 ( ⼤ ) )HAPPY BOOM PILI CRACKERS",
    image: "images/p018.png",
    video: "https://youtu.be/BdCHYLCUyZw?si=8cJEy5tPr9tUwC7T",
    desc: "3 6 / 1 2 / 1 2",
    price: "RM 66",
    overview: [
      "36 发连续升空，花型在高空依次绽放。",
      "请在空旷的户外场地燃放，保持安全距离。"
    ]
  },
  "p026": {
    name: "( 7 ⼨ 錐 形 )HAPPY BOOM FOUNTAIN (1O INCI ICE CREAM)",
    image: "images/p026.png",
    video: "https://youtu.be/JIZfYE8nP8Q?si=IIIgiYzfVJfEqI-W",
    desc: "2 4 / 4",
    price: "RM 70",
    overview: [
      "36 发连续升空，花型在高空依次绽放。",
      "请在空旷的户外场地燃放，保持安全距离。"
    ]
  },
  "p027": {
    name: "( 1 3 ⼨ 錐 形 )HAPPY BOOM 13 INCI CONIC (FOUNTAIN)",
    image: "images/p027.png",
    video: "https://youtu.be/8uHJ4clUBts?si=4twhZfqKC5avGBr4",
    desc: "1 0 / 2",
    price: "RM 118",
    overview: [
      "36 发连续升空，花型在高空依次绽放。",
      "请在空旷的户外场地燃放，保持安全距离。"
    ]
  },
  "p028": {
    name: "( 1 5 ⼨ 錐 形 )HAPPY BOOM 15 INCI ICE CREAM(FOUNTAIN)",
    image: "images/p028.png",
    video: "https://youtu.be/7B_i4Ii-ufw?si=Pcx4ALomkC7PFspG",
    desc: "1 2 / 1",
    price: "RM 150",
    overview: [
      "36 发连续升空，花型在高空依次绽放。",
      "请在空旷的户外场地燃放，保持安全距离。"
    ]
  },
  "p029": {
    name: "( 合 ⽣ 財 / ⽅ ⽅ 得 利 )HAPPY BOOM SKY DRAGON",
    image: "images/p029.jpg",
    video: "https://youtu.be/l52FEPNTXDo?si=FnmOJ-yqRUuAUBWK",
    desc: "4 0 / 1",
    price: "RM 40",
    overview: [
      "36 发连续升空，花型在高空依次绽放。",
      "请在空旷的户外场地燃放，保持安全距离。"
    ]
  },
  "p032": {
    name: "( 5 0 發 ⾶ 天 ⿏ )HAPPY BOOM TIKUS 50 (50 MISILE)",
    image: "images/p032.png",
    video: "https://youtu.be/fHFxSSsfq_s?si=8pJ8NBkx1soxVYRg",
    desc: "3 0 / 2",
    price: "RM 38",
    overview: [
      "36 发连续升空，花型在高空依次绽放。",
      "请在空旷的户外场地燃放，保持安全距离。"
    ]
  },
  "p034": {
    name: "( 孔 雀 開 屏 )HAPPY BOOM PEACOCK FOUNTAIN",
    image: "images/p034.png",
    video: "https://youtu.be/Z2UV0v8awyI?si=N_kGzikkI7zHRUXA",
    desc: "---",
    price: "RM 60",
    overview: [
      "36 发连续升空，花型在高空依次绽放。",
      "请在空旷的户外场地燃放，保持安全距离。"
    ]
  },
  "p035": {
    name: "( 1 號 擦 炮 )HAPPY BOOM MANCIS",
    image: "images/p035.png",
    video: "https://youtu.be/LMK0IyOSSjY?si=TFaTS26gqygkodpm",
    desc: "6 0 / 6 0 / 1 0",
    price: "RM 50",
    overview: [
      "36 发连续升空，花型在高空依次绽放。",
      "请在空旷的户外场地燃放，保持安全距离。"
    ]
  },
  "p036": {
    name: "( 雙 響 擦 炮 2 )HAPPY BOOM MANCIS",
    image: "images/p036.jpg",
    video: "https://youtu.be/YOqXfX4n5e4?si=P8AIwWmlnPTzUSDy",
    desc: "4 0 / 3 0 / 2 0",
    price: "RM 100",
    overview: [
      "36 发连续升空，花型在高空依次绽放。",
      "请在空旷的户外场地燃放，保持安全距离。"
    ]
  },
  "p037": {
    name: "( 雙 響 擦 炮 3 )HAPPY BOOM MANCIS",
    image: "images/p035.png",
    video: "https://youtu.be/_kDnTSvMndU?si=VS_gs0BHPdJfZ25M",
    desc: "5 0 / 2 0 / 2 0",
    price: "RM 100",
    overview: [
      "36 发连续升空，花型在高空依次绽放。",
      "请在空旷的户外场地燃放，保持安全距离。"
    ]
  },
  "p038": {
    name: "( 炸 珠 響 天 雷 ( ⼩ ) )HAPPY BOOM THUNDER CLAP(ROCKETS)",
    image: "images/p038.png",
    video: "https://youtu.be/8pZjvgX0woI?si=nILFElx9bc_u6g_X",
    desc: "2 / 2 0 / 2 0 / 3",
    price: "RM 100",
    overview: [
      "36 发连续升空，花型在高空依次绽放。",
      "请在空旷的户外场地燃放，保持安全距离。"
    ]
  },
  "p040": {
    name: "( 笛 ⾳ ⽉ 旅 ⾏ )HAPPY BOOM MOON(ROCKETS)",
    image: "images/p040.png",
    video: "https://youtu.be/9lnJTqlwwas?si=O-oUaW_inl9vlEH5",
    desc: "4 8 / 1 2 / 1 2",
    price: "RM 65",
    overview: [
      "36 发连续升空，花型在高空依次绽放。",
      "请在空旷的户外场地燃放，保持安全距离。"
    ]
  },
  "p041": {
    name: "( ⾬ 打 芭 蕉 ( ⼩ ) )HAPPY BOOM BANANA KECIL",
    image: "images/p041.jpg",
    video: "videos/p041.mp4",
    desc: "6 0 / 6",
    price: "RM 30",
    overview: [
      "36 发连续升空，花型在高空依次绽放。",
      "请在空旷的户外场地燃放，保持安全距离。"
    ]
  },
  "p042": {
    name: "( 雨 打 芭 蕉 ( ⼤ ) 1 . 5 )HAPPY BOOM BANANA HUJAN",
    image: "images/p042.jpg",
    video: "videos/p042.mp4",
    desc: "2 4 / 6",
    price: "RM 78",
    overview: [
      "36 发连续升空，花型在高空依次绽放。",
      "请在空旷的户外场地燃放，保持安全距离。"
    ]
  },
  "p043": {
    name: " 雨 打 芭 蕉 （ ⼤ ） 2 . 0 ⼨HAPPY BOOM BANANA HUJAN",
    image: "images/p043.jpg",
    video: "videos/p043.mp4",
    desc: "1 2 / 6",
    price: "RM 100",
    overview: [
      "36 发连续升空，花型在高空依次绽放。",
      "请在空旷的户外场地燃放，保持安全距离。"
    ]
  },
  "p044": {
    name: " 小 炮 弹HAPPY BOOM CILI PADI",
    image: "images/p044.jpg",
    video: "videos/p044.mp4",
    desc: "1 2 / 1 2",
    price: "RM 120",
    overview: [
      "36 发连续升空，花型在高空依次绽放。",
      "请在空旷的户外场地燃放，保持安全距离。"
    ]
  },
  "p045": {
    name: "一 帆 ⾵ 順HAPPY BOOm cili padi",
    image: "images/p045.png",
    video: "videos/p045.mp4",
    desc: "6 0 / 1",
    price: "RM 15",
    overview: [
      "36 发连续升空，花型在高空依次绽放。",
      "请在空旷的户外场地燃放，保持安全距离。"
    ]
  },
  "p046": {
    name: "( 西 部 未 来 )HAPPY BOOM TOP GUN",
    image: "images/p046.png",
    video: "https://youtu.be/rtr42CrWXHo?si=I1_78vHgcJKgUHUI",
    desc: "9 / 1",
    price: "RM 150",
    overview: [
      "36 发连续升空，花型在高空依次绽放。",
      "请在空旷的户外场地燃放，保持安全距离。"
    ]
  },
  "p047": {
    name: "6 8 8 发 加 特 林HAPPY BOOM toP GUN",
    image: "images/p047.png",
    video: "videos/p047.mp4",
    desc: "1 2 / 1",
    price: "RM 130",
    overview: [
      "36 发连续升空，花型在高空依次绽放。",
      "请在空旷的户外场地燃放，保持安全距离。"
    ]
  },
  "p049": {
    name: "砂 炮 ( 小 )Pop - pop",
    image: "images/p049.jpg",
    video: "videos/p049.mp4",
    desc: "1 2 / 5 0 / 3 5",
    price: "RM 75",
    overview: [
      "36 发连续升空，花型在高空依次绽放。",
      "请在空旷的户外场地燃放，保持安全距离。"
    ]
  },
  "p052": {
    name: "( 8 尺 红 炮 （0.7 X 3.0 X 2⽶4))HAPPY BOOM RED CRACKER (8 FEET)",
    image: "images/p052.png",
    video: "videos/p052.mp4",
    desc: "4 0 / 1",
    price: "RM 32",
    overview: [
      "36 发连续升空，花型在高空依次绽放。",
      "请在空旷的户外场地燃放，保持安全距离。"
    ]
  },
  "p059": {
    name: " 6 ( 8 8 尺 满 地 黄 ⾦ )HAPPY BOOM CELEBRATION Gold CRACKER (88 Feet)",
    image: "images/p059.png",
    video: "videos/p059.mp4",
    desc: "4 / 1",
    price: "RM 688",
    overview: [
      "36 发连续升空，花型在高空依次绽放。",
      "请在空旷的户外场地燃放，保持安全距离。"
    ]
  },
  "p060": {
    name: "( 1 0 8 尺 满 地 黄 ⾦ )HAPPY BOOM CELEBRATION Gold CRACKER (108 Feet)",
    image: "images/p060.png",
    video: "videos/p060.mp4",
    desc: " 3 / 1",
    price: "RM 738",
    overview: [
      "36 发连续升空，花型在高空依次绽放。",
      "请在空旷的户外场地燃放，保持安全距离。"
    ]
  },
  "p061": {
    name: "( 8 尺 玫 瑰 红(0.8 x 3.0 x 2⽶4)HAPPY BOOM Rose pink CRACKER(8 feet)",
    image: "images/p061.png",
    video: "videos/p061.mp4",
    desc: "3 0 / 1",
    price: "RM 40",
    overview: [
      "36 发连续升空，花型在高空依次绽放。",
      "请在空旷的户外场地燃放，保持安全距离。"
    ]
  },
  "p062": {
    name: "( 1 8 尺 玫 瑰 红 )HAPPY BOOM CELEBRATION ROSE PINK CRACKER(18 FEET)",
    image: "images/p062.png",
    video: "videos/p062.mp4",
    desc: "1 8 / 1",
    price: "RM 138",
    overview: [
      "36 发连续升空，花型在高空依次绽放。",
      "请在空旷的户外场地燃放，保持安全距离。"
    ]
  },
  "p063": {
    name: "( 3 0 尺 玫 瑰 红 )HAPPY BOOM ROSE pink CRACKER (CAKE) (30 FEET)",
    image: "images/p063.png",
    video: "videos/p063.mp4",
    desc: "6 / 1",
    price: "RM 238",
    overview: [
      "36 发连续升空，花型在高空依次绽放。",
      "请在空旷的户外场地燃放，保持安全距离。"
    ]
  },
  "p064": {
    name: "( 8 8 尺 玫 瑰 红 )HAPPY BOOM CELEBRATION Rose pink CRACKER(88 FEET)",
    image: "images/p064.png",
    video: "videos/p064.mp4",
    desc: "4 / 1",
    price: "RM 688",
    overview: [
      "36 发连续升空，花型在高空依次绽放。",
      "请在空旷的户外场地燃放，保持安全距离。"
    ]
  },
  "p065": {
    name: "( 1 0 8 尺 玫 瑰 红 )HAPPY BOOM CELEBRATION Rose pink CRACKER (108 Feet)",
    image: "images/p065.png",
    video: "videos/p065.mp4",
    desc: "3 0 / 1",
    price: "RM 738",
    overview: [
      "36 发连续升空，花型在高空依次绽放。",
      "请在空旷的户外场地燃放，保持安全距离。"
    ]
  },
   "p066": {
    name: "( 4 ⼨ ⾼ ( 0 . 8 ⼨ ) 1 6 發 )HAPPY BOOM SHOOT CAKE(4 / 16 SHOT)",
    image: "images/p066.jpg",
    video: "videos/p066.mp4",
    desc: "4 0 / 1",
    price: "RM 45",
    overview: [
      "36 发连续升空，花型在高空依次绽放。",
      "请在空旷的户外场地燃放，保持安全距离。"
    ]
  },
  "p067": {
    name: "( 4 ⼨ ⾼ ( 0.8 ⼨ ) 25 發)HAPPY BOOM SHOOT CAKE(4 / 25SHOT)",
    image: "images/p067.jpg",
    video: "https://youtu.be/PZvZlFQ7WKY?si=EBCSA2IBV5gOshrv",
    desc: "3 0 / 1",
    price: "RM 70",
    overview: [
      "36 发连续升空，花型在高空依次绽放。",
      "请在空旷的户外场地燃放，保持安全距离。"
    ]
  },
  "p067A": {
    name: "( 4 ⼨ ⾼ ( 0 . 8 ⼨ ) 25 發 )HAPPY BOOM SHOOT CAKE( 4 / 25 SHOT)",
    image: "images/p067A.jpg",
    video: "https://youtu.be/HA4HzMOWL2A?si=lGuOPohsuThOLxBV",
    desc: "2 4 / 1",
    price: "RM 70",
    overview: [
      "36 发连续升空，花型在高空依次绽放。",
      "请在空旷的户外场地燃放，保持安全距离。"
    ]
  },
  "p068": {
    name: "( 4 ⼨ ⾼ ( 0 . 8 ⼨ ) 3 6 發 )HAPPY BOOM SHOOT CAKE(4 / 36 SHOT)",
    image: "images/p068.jpg",
    video: "videos/p068.mp4",
    desc: "1 8 / 1",
    price: "RM 98",
    overview: [
      "36 发连续升空，花型在高空依次绽放。",
      "请在空旷的户外场地燃放，保持安全距离。"
    ]
  },
  "p068A": {
    name: "( 4 ⼨ ⾼ ( 0 . 8 ⼨ ) 3 6 發 )HAPPY BOOM SHOOT CAKE(4 / 36 SHOT)",
    image: "images/p068A.jpg",
    video: "https://youtu.be/IQoZfAbhvIw?si=594yJ9nE-ybYVlrZ",
    desc: "1 8 / 1",
    price: "RM 98",
    overview: [
      "36 发连续升空，花型在高空依次绽放。",
      "请在空旷的户外场地燃放，保持安全距离。"
    ]
  },
  "p069": {
    name: "( 4 ⼨ ⾼ ( 0 . 8 ⼨ ) 4 9 發 )HAPPY BOOM SHOOT CAKE(4 / 49 SHOT)",
    image: "images/p069.jpg",
    video: "https://youtu.be/lAjVHS3PYeU?si=6x8iYTrjfZcfXgfX",
    desc: "1 6 / 1",
    price: "RM 130",
    overview: [
      "36 发连续升空，花型在高空依次绽放。",
      "请在空旷的户外场地燃放，保持安全距离。"
    ]
  },
  "p069A": {
    name: "( 4 ⼨ ⾼ ( 0 . 8 ⼨ ) 3 6 發 )HAPPY BOOM SHOOT CAKE(4 / 36 SHOT)",
    image: "images/p069A.jpg",
    video: "https://youtu.be/GQWzHkFGMWk?si=vIyw_I9hIiFT7gpH",
    desc: "1 2 / 1",
    price: "RM 130",
    overview: [
      "36 发连续升空，花型在高空依次绽放。",
      "请在空旷的户外场地燃放，保持安全距离。"
    ]
  },
  "p070": {
    name: "( 4 ⼨ ⾼ ( 0 . 8 ⼨ ) 1 3 8 發 )HAPPY BOOM SHOOT CAKE(4 / 138 SHOT)",
    image: "images/p070.jpg",
    video: "https://youtu.be/uCvxND_8mpE?si=kPihuA9L12Ks_eMk",
    desc: "4 / 1",
    price: "RM 348",
    overview: [
      "36 发连续升空，花型在高空依次绽放。",
      "请在空旷的户外场地燃放，保持安全距离。"
    ]
  },
  "p070A": {
    name: "( 4 ⼨ ⾼ ( 0 . 8 ⼨ ) 1 3 8 發 )HAPPY BOOM SHOOT CAKE(4 / 138 SHOT)",
    image: "images/p070A.jpg",
    video: "https://youtu.be/irhSTD6rYN0?si=9HoJiWz_V4LhUR09",
    desc: "4 / 1",
    price: "RM 348",
    overview: [
      "36 发连续升空，花型在高空依次绽放。",
      "请在空旷的户外场地燃放，保持安全距离。"
    ]
  },
"p071": {
    name: "( 1 寸 + 1 . 2 ⼨ 1 3 8 发 异 形 ⼀ ⻜ 冲 天 )HAPPY BOOM ASSORTED CELEBRATION CAKE REPEATER(9 / (H) 1.5 / (D) 138 SHOT)",
    image: "images/p071.jpg",
    video: "https://youtu.be/NPOg3LPmlQA?si=Uug4XmXa01zuB_c-",
    desc: "1 / 1",
    price: "RM 1300",
    overview: [
      "36 发连续升空，花型在高空依次绽放。",
      "请在空旷的户外场地燃放，保持安全距离。"
    ]
  },
"p072": {
    name: "( 1 寸 + 1 . 2 ⼨ 1 3 8 发 异 形 ⼀ ⻜ 冲 天 )HAPPY BOOM ASSORTED CELEBRATION CAKE REPEATER(9 / (H) 1.5 / (D) 138 SHOT)",
    image: "images/p072.jpg",
    video: "https://youtu.be/LIRrXs7FyL0?si=P1pN9YIoKzV2Gmyw",
    desc: "1 / 1",
    price: "RM 1300",
    overview: [
      "36 发连续升空，花型在高空依次绽放。",
      "请在空旷的户外场地燃放，保持安全距离。"
    ]
  },
"p073": {
    name: "( 1 寸 + 1 . 2 ⼨ 1 3 8 发 异 形 ⼀ ⻜ 冲 天 )HAPPY BOOM ASSORTED CELEBRATION CAKE REPEATER(9 / (H) 1.5 / (D) 138 SHOT)",
    image: "images/p073.jpg",
    video: "https://youtu.be/ASsQg0slUQk?si=kvm69Sb60Zbv74pc",
    desc: "1 / 1",
    price: "RM 1300",
    overview: [
      "36 发连续升空，花型在高空依次绽放。",
      "请在空旷的户外场地燃放，保持安全距离。"
    ]
  },
"p074": {
    name: "1 . 2 寸 1 3 8 发 异 形 马 到 成 功HAPPY BOOM SHOOT CAKE(4 / (H) 0.8 / (D) 138 SHOT",
    image: "images/p074.jpg",
    video: "videos/p074.mp4",
    desc: "1 / 1",
    price: "RM 1300",
    overview: [
      "36 发连续升空，花型在高空依次绽放。",
      "请在空旷的户外场地燃放，保持安全距离。"
    ]
  },
"p075": {
    name: "1 . 2 寸 1 0 0 发 日 景 彩 烟HAPPY BOOM ASSORTED CELEBRATION CAKE REPEATER(1.2 / (D) 100 SHOT)",
    image: "images/p075.jpg",
    video: "videos/p075.mp4",
    desc: "1 / 1",
    price: "RM 1300",
    overview: [
      "36 发连续升空，花型在高空依次绽放。",
      "请在空旷的户外场地燃放，保持安全距离。"
    ]
  },
"p076": {
    name: "纸 管 花 （ 1 3 8 发 ) （ 烈 焰 战 神 ）HAPPY BOOM ASSORTED CELEBRATION CAKE REPEATER(1.5 INCH 138 SHOT)(1.2 / (D) 100 SHOT)",
    image: "images/p076.jpg",
    video: "https://youtu.be/zB1_sOHO8Hk?si=d2S5kA-bsMyzh3JL",
    desc: "1 / 1",
    price: "RM 1300",
    overview: [
      "36 发连续升空，花型在高空依次绽放。",
      "请在空旷的户外场地燃放，保持安全距离。"
    ]
  },
  "p080": {
    name: "响 尾 花 蕾 1 0 寸 ⾼ ( 1 ⼨ + 1 ⼨ ) 2 5 發HAPPY BOOM SHOOT CAKE(10 / (H) (1 + 1 /) (D) 25 SHOT)",
    image: "images/p080.png",
    video: "https://youtu.be/IrGDkS5GX-o?si=CmU3rqbHGf4ueJvz",
    desc: "3 / 1",
    price: "RM 400",
    overview: [
      "36 发连续升空，花型在高空依次绽放。",
      "请在空旷的户外场地燃放，保持安全距离。"
    ]
  },
  "p083": {
    name: "1 3 8 发 造 型 （ 银 狼 风 暴 ）HAPPY BOOM ASSORTED CELEBRATION CAKE REPEATER(1.5 INCH 138 SHOT)",
    image: "images/p083.jpg",
    video: "https://youtu.be/FvaD2Q_kZYI?si=v5gyQMzXmFOTAwdE",
    desc: "1 / 1",
    price: "RM 1300",
    overview: [
      "36 发连续升空，花型在高空依次绽放。",
      "请在空旷的户外场地燃放，保持安全距离。"
    ]
  },
  "p084": {
    name: "1 3 8 发 造 型 （ 万 炮 齐 鸣 ）HAPPY BOOM ASSORTED CELEBRATION CAKE REPEATER(1.5 INCH 138 SHOT)",
    image: "images/p084.jpg",
    video: "https://youtu.be/Kc088cViAKE?si=bPjvtqbxNXeJqqtI",
    desc: "1 / 1",
    price: "RM 1300",
    overview: [
      "36 发连续升空，花型在高空依次绽放。",
      "请在空旷的户外场地燃放，保持安全距离。"
    ]
  },
  "p085": {
    name: "狼 嚎 1 0 0 发 （ 风 暴 狼 嚎 ）HAPPY BOOM ASSORTED CELEBRATION CAKE REPEATER(100 SHOT)",
    image: "images/p085.jpg",
    video: "https://youtu.be/j1PHoS5DmY4?si=cNCPThzu4IQTbFlN",
    desc: "1 / 1",
    price: "RM 1300",
    overview: [
      "36 发连续升空，花型在高空依次绽放。",
      "请在空旷的户外场地燃放，保持安全距离。"
    ]
  },
  "p086": {
    name: "三 万 九 母 ⼦ 炮 (6 M)HAPPY BOOM CELEBRATION 39000 RED FIRE CRACKER(6M)(100 SHOT)",
    image: "images/p086.png",
    video: "videos/p086.mp4",
    desc: "5 / 1",
    price: "RM 500",
    overview: [
      "36 发连续升空，花型在高空依次绽放。",
      "请在空旷的户外场地燃放，保持安全距离。"
    ]
  },
   "p092": {
    name: "9 寸 高 1 寸 + 1 . 2 寸 ( 8 4 + 8 4 ) 發 梦 幻 星 空HAPPY BOOM ASSORTED CELEBRATION CAKE REPEATER(9 / (H) 1 + 1.2 / (D) (84 + 84) SHOT)",
    image: "images/p092.png",
    video: "videos/p092.mp4",
    desc: "2 / 1",
    price: "RM 1300",
    overview: [
      "36 发连续升空，花型在高空依次绽放。",
      "请在空旷的户外场地燃放，保持安全距离。"
    ]
  },
 "p094": {
    name: "1 万 礼 炮 ( 2 . 4 M )HAPPY BOOM CELEBRATION 10000 RED FIRE CRACKER (2.4M)",
    image: "images/p094.jpg",
    video: "https://youtu.be/hQNC7gODbyo?si=2eqVkwRYaYz2ikxj",
    desc: "1 0 / 1",
    price: "RM 150",
    overview: [
      "36 发连续升空，花型在高空依次绽放。",
      "请在空旷的户外场地燃放，保持安全距离。"
    ]
  },
 "p096": {
    name: "1 0 万 （ 马 头 红 炮 ） ( 1 0 . 6 M )HAPPY BOOM CELEBRATION 100000 RED FIRE CRACKER (10.6M)",
    image: "images/p096.jpg",
    video: "https://youtu.be/e6CWuGnREdw?si=xw2AXkoNybMADPU5",
    desc: "2 / 1",
    price: "RM 800",
    overview: [
      "36 发连续升空，花型在高空依次绽放。",
      "请在空旷的户外场地燃放，保持安全距离。"
    ]
  },
  "p097": {
    name: "1 0 万 头 全 红 礼 炮 ( 1 0 . 6 M )HAPPY BOOM CELEBRATION 39000 RED FIRE CRACKER (6M)(100 SHOT)",
    image: "images/p097.png",
    video: "videos/p097.mp4",
    desc: "3 / 1",
    price: "RM 800",
    overview: [
      "36 发连续升空，花型在高空依次绽放。",
      "请在空旷的户外场地燃放，保持安全距离。"
    ]
  },
  "p110": {
    name: "彩 虹 风 ⻋H A P P Y B O O M F I R E W O R K",
    image: "images/p110.png",
    video: "https://youtu.be/_CD1yqNs8m4?si=nYb-tWThNXGhXtU0",
    desc: "2 0 / 2",
    price: "RM 80",
    overview: [
      "36 发连续升空，花型在高空依次绽放。",
      "请在空旷的户外场地燃放，保持安全距离。"
    ]
  },
  "p111": {
    name: "9 寸 ⾼ 1 . 2 ⼨ 1 3 8 發 福 运 连 连HAPPY BOOM ASSORTED CELEBRATION CAKE REPEATER(9 / (H) 1.2 / (D) 138 SHOT)",
    image: "images/p111.png",
    video: "https://youtu.be/Y_F4orM27hg?si=LhOZpfSEQCcm8rbq",
    desc: "1 / 1",
    price: "RM 1300",
    overview: [
      "36 发连续升空，花型在高空依次绽放。",
      "请在空旷的户外场地燃放，保持安全距离。"
    ]
  },
  "p112": {
    name: "9 寸 ⾼ 1 . 5 ⼨ 1 3 8 發 五 彩 缤 纷HAPPY BOOM ASSORTED CELEBRATION CAKE REPEATER(9 / (H) 1.5 / (D) 138 SHOT)",
    image: "images/p112.png",
    video: "https://youtu.be/pKtQPAiz1Bc?si=Lb5nyHzFBwNa5wl1",
    desc: "---",
    price: "RM 1300",
    overview: [
      "36 发连续升空，花型在高空依次绽放。",
      "请在空旷的户外场地燃放，保持安全距离。"
    ]
  },
  "p114": {
    name: "1 9 . 9 寸 1 3 8 发 混 管 c - 1 直 上 + 异 形 （ 天 ⽕ ⾄ 尊 ）HAPPY BOOM ASSORTED CELEBRATION CAKE REPEATER(1.5 INCH 138 SHOT)",
    image: "images/p114.jpg",
    video: "https://youtu.be/lreeWk-OAuw?si=e3LUGv-NmVa4JFow",
    desc: "1 / 1",
    price: "RM 1500",
    overview: [
      "36 发连续升空，花型在高空依次绽放。",
      "请在空旷的户外场地燃放，保持安全距离。"
    ]
  },
  "p115": {
    name: "2 0 . 9 寸 1 3 8 发 混 管 c - 2 直 上 + 异 形 （ 雷 霆 万 钧 ）HAPPY BOOM ASSORTED CELEBRATION CAKE REPEATER(1.5 INCH 138 SHOT) ",
    image: "images/p115.jpg",
    video: "https://youtu.be/EyWLN4Phb50?si=rWMOEOn-e7tWrrkG",
    desc: "1 / 1",
    price: "RM 1500",
    overview: [
      "36 发连续升空，花型在高空依次绽放。",
      "请在空旷的户外场地燃放，保持安全距离。"
    ]
  },
 };