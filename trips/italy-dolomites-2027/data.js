window.TRIP = {
  id: "italy-dolomites-2027",
  title: "威尼斯＋多洛米蒂",
  subtitle: "加達湖檸檬小鎮 · 西、南、東多洛米蒂 · 威尼斯水都",
  dates: "2027.07.03 — 07.19",
  daysLabel: "17 天 · 四人自駕",
  updated: "2026-12-30 試作版",
  purpose: "出發前給自己與同行人看的行程計畫書：每天去哪、吃什麼、住哪裡、幾點出發，一頁看完。",
  cover: "images/image44.webp",
  route: ["威尼斯機場", "加達湖", "Ortisei", "Moena", "San Vito", "威尼斯"],
  map: {
    caption: "OpenStreetMap 真地圖，可拖動與縮放；虛線為移動順序（非實際道路）。威尼斯機場取車，先西行加達湖，再由西向東穿越多洛米蒂，最後回威尼斯還車。",
    points: [
      {x:752,y:292,lat:45.5053,lng:12.3519,label:"威尼斯機場",sub:"取車／還車",anchor:"end",dy:-34},
      {x:118,y:238,lat:45.8150,lng:10.7910,label:"加達湖檸檬小鎮",tip:"right",sub:"2 晚",anchor:"start",dy:6},
      {x:372,y:140,lat:46.5760,lng:11.6710,label:"Ortisei",sub:"西多洛米蒂 · 5 晚",anchor:"middle",dy:-40},
      {x:438,y:226,lat:46.3770,lng:11.6590,label:"Moena",tip:"bottom",sub:"南多洛米蒂 · 3 晚",anchor:"middle",dy:38},
      {x:628,y:158,lat:46.4640,lng:12.2080,label:"San Vito",sub:"東多洛米蒂 · 3 晚",anchor:"middle",dy:-40},
      {x:692,y:348,lat:45.4900,lng:12.2380,label:"威尼斯",tip:"bottom",sub:"2 晚",anchor:"end",dy:36}
    ],
    legs: ["170 km · 約 2.5 小時", "約 2.5 小時", "山口公路", "約 2.5 小時", "約 2 小時", ""]
  },
  flights: [
    ["去程", "7/3 00:30 桃園 → 杜拜轉機 → 13:30 威尼斯 VCE", "阿聯酋航空 EK387／EK135（參考航班）"],
    ["回程", "7/18 15:35 威尼斯 → 杜拜轉機 → 7/19 16:15 桃園", "阿聯酋航空 EK136／EK366（參考航班）"]
  ],
  bases: [
    ["7/3–7/5", "加達湖檸檬小鎮", "2 晚", "住宿名稱待確認"],
    ["7/5–7/10", "Ortisei 西多洛米蒂", "5 晚", "Apartments Christa App A"],
    ["7/10–7/13", "Moena 南多洛米蒂", "3 晚", "Casa Patty Moena"],
    ["7/13–7/16", "San Vito di Cadore 東多洛米蒂", "3 晚", "Patty's House – Marcora"],
    ["7/16–7/18", "威尼斯 Mestre", "2 晚", "Suite Apartment Mestre"]
  ],
  costs: [
    ["國際機票", "NT$35,000 × 4 人", 140000, "預算"],
    ["住宿 15 晚", "五個基地合計", 172265, "部分金額待確認"],
    ["租車＋油錢", "全程自駕", 70000, "預估"],
    ["纜車票", "NT$6,000 × 4 人", 24000, "預估"]
  ],
  costNotes: ["已知項目小計每人約 NT$101,566；餐食、保險、網卡、城市稅與威尼斯交通尚未全部計入。", "餐食先抓每人約 NT$20,000，實際依自煮與餐廳比例調整。"],
  days: [
    {n:1,date:"7/3（六）",title:"抵達威尼斯，開向加達湖檸檬小鎮",base:"檸檬小鎮",effort:"輕鬆",summary:"長途飛行後取車，沿高速公路前往加達湖，在檸檬香氣的小鎮湖畔吃晚餐、看夕陽。",meals:"早／午：飛機餐 · 晚：Bar Al Porto",stay:"檸檬小鎮住宿（名稱待確認）",photos:["image17","image28","image22","image24"],links:[["加達湖遊記","https://sherowang.blogspot.com/2024/05/20230605.html?m=1"],["檸檬小鎮介紹","https://magiccat.tw/limone-sul-garda/"]],timeline:[["00:30–13:30","桃園經杜拜飛抵威尼斯"],["13:30–16:00","機場取車"],["16:00–18:30","自駕 170 km 前往加達湖"],["19:30–21:30","湖畔晚餐與散步"]]},
    {n:2,date:"7/4（日）",title:"檸檬小鎮與懸空湖畔步道",base:"檸檬小鎮",effort:"輕鬆",summary:"走嵌在峭壁上的湖畔棧道，下午逛老街、檸檬園與咖啡廳，慢慢進入義大利節奏。",meals:"早：飯店 · 午：Turista Pizzeria · 晚：待定",stay:"檸檬小鎮住宿",photos:["image23","image26","image25","image20"],links:[["加達湖第二篇","https://sherowang.blogspot.com/2024/05/20230606-20230605.html?m=1"]],timeline:[["09:30–12:30","Ciclopedonale 懸空步道"],["12:30–14:00","披薩午餐"],["14:00–17:30","老街、檸檬酒與百年檸檬園"]],backup:"不想走完全程，走到精華懸空段拍照即可折返。"},
    {n:3,date:"7/5（一）",title:"移動日：前往 Ortisei 童話小鎮",base:"Ortisei",effort:"輕鬆",summary:"行李直達西多洛米蒂基地，下午逛木雕小鎮、補給超市，之後五晚不用換住宿。",meals:"早：飯店 · 晚：公寓自煮",stay:"Apartments Christa App A",photos:["image31"],links:[["Ortisei 基地攻略","https://magiccat.tw/ortisei/"]],timeline:[["09:30–12:30","開車直達 Ortisei"],["12:30–14:00","入住、卸行李"],["14:00–17:00","小鎮散步與紀念品"],["17:00–18:30","CONAD／Despar 採買"]]},
    {n:4,date:"7/6（二）",title:"Seceda 絕美刀背稜線",base:"Ortisei",effort:"中等",summary:"趕第一班纜車上 2,500 公尺，看 Fermeda 尖峰與刀鋒般的稜線，山屋午餐正對群山。",meals:"早：自煮 · 午：Baita Sofie · 晚：Tubladel",stay:"Apartments Christa App A",photos:["image36"],links:[["Seceda 遊記","https://sherowang.blogspot.com/2024/04/20230603-seceda.html"],["Seceda 攻略","https://travelwithmiya.com/seceda/"]],timeline:[["08:30","首班纜車上山"],["09:00–12:30","稜線健行"],["12:30–14:00","Baita Sofie 午餐"],["18:30–21:00","Tubladel 晚餐"]],backup:"輕鬆版只走到十字架觀景點，再去山屋喝咖啡。"},
    {n:5,date:"7/7（三）",title:"Alpe di Siusi 歐洲最大高山草原",base:"Ortisei",effort:"輕鬆至中等",summary:"在綠色高原正對長石山漫步，木屋、野花與草原一路展開，是最療癒的一天。",meals:"早：自煮 · 午：Rauchhütte · 晚：自煮",stay:"Apartments Christa App A",photos:["image27","image29","image33","image34"],links:[["休斯高原遊記","https://sherowang.blogspot.com/2023/11/0602.html"]],timeline:[["08:45–09:30","纜車上高原"],["09:30–12:30","草原漫遊"],["12:30–14:00","山屋午餐"],["17:00 後","回 Ortisei 補給自煮"]]},
    {n:6,date:"7/8（四）",title:"刀鋸山步道與聖馬達萊娜教堂",base:"Ortisei",effort:"中等",summary:"Adolf-Munkel-Weg 林道通往 Geisler Alm，下午拍富內斯山谷最經典的教堂與刀鋸山同框。",meals:"早：自煮 · 午：Geisler Alm · 晚：自煮",stay:"Apartments Christa App A",photos:["image38","image37"],links:[["刀鋸山遊記","https://sherowang.blogspot.com/2023/10/0601.html"],["Santa Maddalena","https://zstravelliving.com/santa-maddalena/"]],timeline:[["08:00–09:00","前往富內斯山谷"],["09:00–13:00","Adolf-Munkel-Weg"],["13:00–14:30","Geisler Alm 午餐"],["14:45–15:45","聖馬達萊娜拍照點"]],backup:"捷徑版走 Trail 36 直達山屋，單程約 1.5 小時。"},
    {n:7,date:"7/9（五）",title:"三大山口巡禮與 Lago Boè",base:"Ortisei",effort:"輕鬆",summary:"Passo Gardena 兩側短健行、山口餐廳午餐，下午搭纜車去高山湖，整天都在稜線旁。",meals:"早：自煮 · 午：Chalet Gerard · 晚：自煮",stay:"Apartments Christa App A",photos:["image43","image39","image41","image40","image32"],links:[["Passo Gardena 北側","https://sherowang.blogspot.com/2024/12/20240614-val-di-fassa-passo-gardena.html"],["Lago Boè","https://sherowang.blogspot.com/2024/12/20240616-val-di-fassa-lago-boehotel.html?m=1"]],timeline:[["09:30–11:30","Passo Gardena 北側"],["11:30–13:00","南側／Vajolet"],["13:00–14:30","Chalet Gerard 午餐"],["15:00–17:30","Lago Boè 健行"]],backup:"山景看膩可換修道院酒莊＋中世紀城堡一日遊。"},
    {n:8,date:"7/10（六）",title:"Passo Sella、卡雷扎湖，移往 Moena",base:"Moena",effort:"輕鬆",summary:"翻過 Sella 山口看巨岩城，停綠寶石般的卡雷扎湖，傍晚入住南多洛米蒂基地。",meals:"午：Passo Sella 山屋 · 晚：自煮",stay:"Casa Patty Moena",photos:["image5","image13","image11"],links:[["Passo Sella 遊記","https://sherowang.blogspot.com/2024/12/20240615-val-di-fassa-passo-sellapasso.html"],["卡雷扎湖","https://sherowang.blogspot.com/2024/11/20240610-val-di-fassa-earth.html?m=1"]],timeline:[["08:00–11:30","Passo Sella 山口巡禮"],["11:30–13:00","山屋午餐"],["13:30–15:30","Lago di Carezza"],["16:00–17:30","抵達 Moena 入住"]]},
    {n:9,date:"7/11（日）",title:"Passo Pordoi 多洛米蒂露台",base:"Moena",effort:"輕鬆",summary:"纜車直登 2,950 公尺 Sass Pordoi，360 度看群山，再去 Col Rodella 看長石山全景。",meals:"午：Rifugio Maria · 晚：自煮",stay:"Casa Patty Moena",photos:["image4","image6"],links:[["多洛米蒂露台","https://hahalitravel.blogspot.com/2018/10/terrazza-delle-dolomiti.html"],["Col Rodella","http://hahalitravel.blogspot.com/2018/08/col-rodella.html"]],timeline:[["上午","Sass Pordoi 纜車與山頂漫步"],["中午","Rifugio Maria 午餐"],["下午","Col Rodella 纜車"]],backup:"可換 Bolzano 冰人博物館與拱廊市集，補人文行程。"},
    {n:10,date:"7/12（一）",title:"Fuciade 童話步道與 Val San Nicolò",base:"Moena",effort:"輕鬆",summary:"平緩碎石路穿過野花與木屋，米其林推薦山屋午餐，下午走進溪谷秘境。",meals:"午：Rifugio Fuciade · 晚：自煮",stay:"Casa Patty Moena",photos:["image19","image16","image18","image42","image12"],links:[["Fuciade 步道","https://sherowang.blogspot.com/2024/11/20240611-val-di-fassa-lago-di.html?m=1"],["Val San Nicolò","https://sherowang.blogspot.com/2025/01/20240619-val-di-fassa.html"]],timeline:[["09:30–12:30","Fuciade 步道"],["12:30–14:00","Rifugio Fuciade 午餐"],["14:30–17:30","Val San Nicolò"]]},
    {n:11,date:"7/13（二）",title:"移動東多洛米蒂，布萊埃斯湖黃昏",base:"San Vito",effort:"輕鬆",summary:"先進民宿卸行李，空車去馬勒莊園看高山動物，四點後進布萊埃斯湖看船屋倒影。",meals:"早：自理 · 晚：自煮",stay:"Patty's House – Marcora",photos:["image45","image35"],links:[["布萊埃斯湖","https://tings.tw/lake-braies/"]],timeline:[["08:30–10:30","前往 San Vito"],["10:30–11:30","入住寄放行李"],["11:30–15:30","Gustav Mahler Stube"],["16:00–18:30","Lake Braies"]]},
    {n:12,date:"7/14（三）",title:"地標三峰山 Tre Cime 大環線",base:"San Vito",effort:"全程最累",summary:"六點半出發搶停車位，走三峰山經典環線到 Locatelli 山屋，下山再去密蘇里納湖散步。",meals:"早：自理 · 午：Rifugio Locatelli · 晚：自煮",stay:"Patty's House – Marcora",photos:["image10","image30","image3"],links:[["三峰山遊記","https://sherowang.blogspot.com/2024/05/20230607.html"]],timeline:[["06:30","準時出發"],["08:00–14:30","Tre Cime 環線健行"],["12:00–13:30","Locatelli 山屋午餐"],["15:00–16:30","Lago di Misurina"]],backup:"累了走到 Lavaredo 鞍部拍照後原路折返，縮短為 2.5–3 小時。"},
    {n:13,date:"7/15（四）",title:"五塔山巨岩與 Cortina 精品小鎮",base:"San Vito",effort:"中等",summary:"纜車直達五塔山，走一戰博物館環線，山屋吃鹿肉寬麵，下午逛 Cortina 商圈。",meals:"早：自理 · 午：Scoiattoli／Averau · 晚：自煮",stay:"Patty's House – Marcora",photos:["image14"],links:[["五塔山攻略","https://tings.tw/cinque-torri/"]],timeline:[["08:30–09:30","前往纜車站"],["09:30–12:30","五塔山環線"],["12:30–14:30","山屋午餐"],["15:30–18:00","Cortina 逛街"]]},
    {n:14,date:"7/16（五）",title:"回到威尼斯，黃昏貢多拉",base:"威尼斯 Mestre",effort:"中等",summary:"開車回威尼斯，學院橋看大運河，冰淇淋、提拉米蘇巡禮，傍晚七點搭貢多拉。",meals:"午：待定 · 晚：Capri／Vite Rossa",stay:"Suite Apartment Mestre",photos:["image9","image15","image8"],links:[["貢多拉攻略","https://fanfan.com.tw/gondola/"],["Gelateria Gallonetto","https://yukigo.tw/gallonetto/"],["I Tre Mercanti","https://yukigo.tw/i-tre-mercanti/"]],timeline:[["09:30–12:00","開車前往 Mestre"],["14:30–15:00","火車進威尼斯本島"],["15:00–17:00","甜點巡禮"],["17:00–18:45","學院橋"],["19:00","黃昏貢多拉"]]},
    {n:15,date:"7/17（六）",title:"威尼斯一日遊：聖馬可與里亞托",base:"威尼斯 Mestre",effort:"中等",summary:"水上巴士巡航大運河，聖馬可鐘樓登頂，里亞托橋與購物大道，晚上慶功披薩。",meals:"午：Dal Moro's／Gislon · 晚：Da Michele",stay:"Suite Apartment Mestre",photos:["image1","image7","image2","image21"],links:[["聖馬可鐘樓","https://fanfan.com.tw/st-marks-bell-tower/"],["威尼斯購物地圖","https://fanfan.com.tw/venice-shoppingmap/"]],timeline:[["09:30–10:15","1 號水上巴士"],["10:15–12:30","聖馬可廣場與鐘樓"],["12:30–14:00","午餐"],["14:00–16:30","Mercerie 與里亞托橋"],["19:30–21:30","慶功晚餐"]]},
    {n:16,date:"7/18（日）",title:"還車，搭機離開威尼斯",base:"機上",effort:"輕鬆",summary:"上午前往機場還車，下午搭阿聯酋航空經杜拜返台。",meals:"依航班安排",stay:"機上",photos:[],links:[],timeline:[["11:00–12:00","機場還車"],["15:35","威尼斯起飛"]]},
    {n:17,date:"7/19（一）",title:"抵達桃園，平安回家",base:"台灣",effort:"輕鬆",summary:"下午抵達桃園機場，結束 17 天義大利自駕。",meals:"飛機餐",stay:"回家",photos:[],links:[],timeline:[["03:45","杜拜起飛"],["16:15","抵達桃園"]]}
  ],
  backups: [
    ["體力彈性版", "Seceda、刀鋸山、三峰山、五塔山都已準備縮短路線；累了就折返，不硬走完。"],
    ["山景審美疲勞備案", "第 7 天可換修道院酒莊＋城堡；第 9 天可換 Bolzano 冰人博物館與市集。"],
    ["待確認", "檸檬小鎮住宿名稱（Casa L'Andrunèl／Hotel Castell 兩個版本）；威尼斯住宿金額（NT$15,000／NT$11,911）；東多洛米蒂訂房紀錄；機票尚未訂。"],
    ["照片來源", "本頁照片為行程規劃參考，擷取自各日所附網誌連結；正式公開分享前建議換成自有照片或保留來源標示。"]
  ]
};
