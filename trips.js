// 旅遊計畫入口清單：新增一趟行程時，在這裡加一筆，並建立 trips/<id>/ 資料夾。
window.TRIPS = [
  {
    id: "italy-dolomites-2027",
    name: "2027 多洛米蒂",
    title: "威尼斯＋多洛米蒂 17 天自駕",
    dates: "2027.07.03 — 07.19",
    status: "規劃中",
    summary: "加達湖檸檬小鎮、西／南／東多洛米蒂、威尼斯水都，四人自駕。",
    cover: "trips/italy-dolomites-2027/images/image44.webp",
    href: "trips/italy-dolomites-2027/"
  },
  {
    id: "new-zealand-2025",
    name: "2025 紐西蘭",
    title: "紐西蘭金秋南島 13 天自駕",
    dates: "2025.04.16 — 04.28",
    summary: "皇后鎮、格林諾奇、箭鎮金秋、庫克山、蒂卡波星空、奧馬魯藍企鵝、哈比人村，四人自駕。",
    cover: "trips/new-zealand-2025/images/image33.webp",
    href: "trips/new-zealand-2025/"
  },
  {
    id: "busan-2026",
    name: "2026 釜山",
    title: "韓國釜山 7 天自由行",
    dates: "2026.10.31 — 11.06",
    summary: "海雲台膠囊列車、慶州賞楓、影島白淺灘、甘川洞、廣安里夜景、梵魚寺，四人自由行。",
    cover: "trips/busan-2026/images/image9.webp",
    href: "trips/busan-2026/"
  },
  {
    id: "bali-2026",
    name: "2026 峇里島",
    title: "峇里島九日療癒之旅",
    dates: "2026.04.25 — 05.03",
    summary: "水明漾夕陽、烏魯瓦圖火舞、烏布梯田猴林與狗狗瑜珈、瀑布巡禮、努沙杜瓦萬麗耍廢，三人自由行。",
    cover: "trips/bali-2026/images/image12.webp",
    href: "trips/bali-2026/"
  }  ,
  {
    id: "okinawa-2026",
    name: "2026 沖繩",
    title: "日本沖繩寒假 8 天 7 夜自駕",
    dates: "2026.01.31 — 02.07",
    summary: "中部包棟民宿基地、美國村、玉泉洞、美麗海水族館、八重岳賞櫻、萬座毛古宇利島、波上宮，14 人團自駕。",
    cover: "trips/okinawa-2026/images/image1.webp",
    href: "trips/okinawa-2026/"
  }  ,
  {
    id: "tohoku-2025",
    name: "2025 日本東北",
    title: "日本東北賞楓 9 天自駕",
    dates: "2025.11.01 — 11.09",
    summary: "花卷進仙台出，福島會津五色沼、山形山寺鳴子峽、藏王秋保、猊鼻溪平泉、松島夜楓，三人自駕。",
    cover: "trips/tohoku-2025/images/image6.webp",
    href: "trips/tohoku-2025/"
  },
  {
    id: "nagoya-2024",
    name: "2024 名古屋",
    title: "日本名古屋 8 天自由行",
    dates: "2024.11.02 — 11.09",
    summary: "名古屋城大須熱田神宮、名花之里、伊勢神宮、吉卜力公園、香嵐溪賞楓、高山白川鄉合掌村，三人自由行。",
    cover: "trips/nagoya-2024/images/route-poster.webp",
    href: "trips/nagoya-2024/"
  },
  {
    id: "thailand-2024",
    name: "2024 泰國",
    title: "泰國甲米＋芭達雅八天",
    dates: "2024.07.21 — 07.29",
    summary: "甲米澳南、大象保護區、萊利攀岩、洪島、皮皮島，再轉芭達雅水世界與真理寺，兩人自由行。",
    cover: "trips/thailand-2024/images/route-poster.webp",
    href: "trips/thailand-2024/"
  },
  {
    id: "sabah-2024",
    name: "2024 沙巴",
    title: "馬來西亞沙巴五天",
    dates: "2024.04.24 — 04.28",
    summary: "亞庇加雅街、丹絨亞路夕陽、邦加灣紅樹林螢火蟲天空之鏡、馬努幹島沙比島浮潛、九魯河泛舟，五人自由行。",
    cover: "trips/sabah-2024/images/route-poster.webp",
    href: "trips/sabah-2024/"
  }  ,
  {
    id: "tokyo-2023",
    name: "2023 東京",
    title: "富士山 · 輕井澤 · 東京八天",
    dates: "2023.11.05 — 11.12",
    summary: "成田租車自駕，河口湖紅葉與富士山、山中湖海陸巴士、輕井澤雲場池、昭和紀念公園銀杏、淺草晴空塔，三人自由行。",
    cover: "trips/tokyo-2023/images/route-poster.webp",
    href: "trips/tokyo-2023/"
  }
  ,
  {
    id: "alishan-kenting-2023",
    name: "2023 阿里山墾丁",
    title: "阿里山 · 墾丁 · 台南八天",
    dates: "2023.04.23 — 04.30",
    summary: "平鎮出發，阿里山二延平與森林遊樂區、東港大鵬灣海上教堂、墾丁貓鼻頭關山夕陽與福華耍廢、台南奇美博物館、雲林土庫，國內自駕。",
    cover: "trips/alishan-kenting-2023/images/route-poster.webp",
    href: "trips/alishan-kenting-2023/"
  }
  ,
  {
    id: "kinmen-2022",
    name: "2022 金門",
    title: "金門八天 · 機車慢遊戰地與聚落",
    dates: "2022.11.06 — 11.13",
    summary: "台中飛金門租機車，金城後浦夜遊、烈嶼九宮坑道、古寧頭電瓶車、金湖料羅灣、金沙陽翟山后、沙美瓊林導覽。",
    cover: "trips/kinmen-2022/images/route-poster.webp",
    href: "trips/kinmen-2022/"
  }
  ,
  {
    id: "penghu-2021",
    name: "2021 澎湖",
    title: "澎湖春假 6 天 · 花火節與南海跳島",
    dates: "2021.04.26 — 05.01",
    summary: "西嶼跨海大橋二崁、花火節開幕夜、南海之星跳島七美、馬公中央老街海上花火船、湖西摩西分海，多家庭同行。",
    cover: "trips/penghu-2021/images/route-poster.webp",
    href: "trips/penghu-2021/"
  }
  ,
  {
    id: "nantou-2021",
    name: "2021 南投清境宜蘭",
    title: "南投 · 清境 · 宜蘭八天",
    dates: "2021.11.07 — 11.14",
    summary: "日月潭單車環湖、埔里廣興紙寮、清境餵羊合歡山觀星、石門山百岳、福壽山楓葉武陵農場、宜蘭三星蔥派，家庭自駕。",
    cover: "trips/nantou-2021/images/route-poster.webp",
    href: "trips/nantou-2021/"
  }
];
