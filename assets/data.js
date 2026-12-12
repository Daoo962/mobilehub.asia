const C = [
  ["#2f6b5a", "#9bc4a1"],
  ["#a8331f", "#f08a5d"],
  ["#27408b", "#6fa8dc"],
  ["#4a2c6b", "#c084d6"],
  ["#7a5c12", "#e8c260"],
  ["#1b4d5c", "#5cc2c4"]
];

const PHONES = {
  "Samsung": [["Galaxy S25 Ultra","2025","6.9\" AMOLED 120Hz","Snapdragon 8 Elite","5,000mAh","200MP main"],["Galaxy Z Fold6","2024","7.6\" inner AMOLED","Snapdragon 8 Gen 3","4,400mAh","50MP main"]],
  "Xiaomi": [["Xiaomi 15 Ultra","2025","6.73\" AMOLED 120Hz","Snapdragon 8 Elite","5,410mAh","50MP 1-inch + 200MP periscope"],["Xiaomi 15","2025","6.36\" AMOLED 120Hz","Snapdragon 8 Elite","5,240mAh","50MP Leica triple"]],
  "Apple": [["iPhone 16 Pro Max","2024","6.9\" OLED 120Hz","A18 Pro","about 4,685mAh","48MP main"],["iPhone 16","2024","6.1\" OLED 60Hz","A18","about 3,561mAh","48MP main"]],
  "Google": [["Pixel 9 Pro","2024","6.3\" LTPO OLED 120Hz","Tensor G4","4,700mAh","50MP main"],["Pixel 9a","2025","6.3\" pOLED 120Hz","Tensor G4","5,100mAh","48MP main"]],
  "Huawei": [["Pura 70 Ultra","2024","6.8\" LTPO OLED 120Hz","Kirin 9010","5,200mAh","50MP 1-inch main"],["Mate 60 Pro","2023","6.82\" LTPO OLED 120Hz","Kirin 9000S","5,000mAh","50MP main"]],
  "Honor": [["Magic7 Pro","2024","6.8\" LTPO OLED 120Hz","Snapdragon 8 Elite","5,270mAh","50MP + 200MP periscope"],["Magic V3","2024","7.92\" inner OLED","Snapdragon 8 Gen 3","5,150mAh","50MP main"]],
  "Nokia": [["Nokia G42 5G","2023","6.56\" LCD 90Hz","Snapdragon 480+","5,000mAh","50MP main"],["Nokia XR21","2023","6.49\" LCD 120Hz","Snapdragon 695","4,800mAh","64MP main"]],
  "OPPO": [["Find X8 Pro","2024","6.78\" LTPO AMOLED 120Hz","Dimensity 9400","5,910mAh","50MP quad, two periscopes"],["Reno12 Pro","2024","6.7\" curved AMOLED 120Hz","Dimensity 7300 Energy","5,000mAh","50MP main"]],
  "Sony": [["Xperia 1 VI","2024","6.5\" LTPO OLED 120Hz","Snapdragon 8 Gen 3","5,000mAh","48MP main"],["Xperia 10 VI","2024","6.1\" OLED 60Hz","Snapdragon 6 Gen 1","5,000mAh","48MP main"]],
  "Realme": [["GT 7 Pro","2024","6.78\" LTPO AMOLED 120Hz","Snapdragon 8 Elite","6,500mAh","50MP + periscope"],["13 Pro+","2024","6.7\" curved AMOLED 120Hz","Snapdragon 7s Gen 2","5,200mAh","50MP main"]],
  "LG": [["LG Velvet","2020","6.8\" OLED","Snapdragon 765G","4,300mAh","48MP main"],["LG Wing","2020","6.8\" P-OLED + 3.9\" swivel","Snapdragon 765G","4,000mAh","64MP main"]],
  "OnePlus": [["OnePlus 13","2024","6.82\" LTPO AMOLED 120Hz","Snapdragon 8 Elite","6,000mAh","50MP Hasselblad triple"],["OnePlus 12","2023","6.82\" LTPO AMOLED 120Hz","Snapdragon 8 Gen 3","5,400mAh","50MP Hasselblad triple"]],
  "HTC": [["HTC U24 Pro","2024","6.78\" OLED 120Hz","Snapdragon 7 Gen 3","4,600mAh","50MP main"],["Desire 22 Pro","2022","6.6\" LCD 120Hz","Snapdragon 695","4,520mAh","64MP main"]],
  "Nothing": [["Phone (3)","2025","6.67\" AMOLED 120Hz","Snapdragon 8s Gen 4","5,150mAh","50MP triple"],["Phone (2a)","2024","6.7\" AMOLED 120Hz","Dimensity 7200 Pro","5,000mAh","50MP dual"]],
  "Motorola": [["Razr+ 2024","2024","6.9\" inner pOLED 165Hz","Snapdragon 8s Gen 3","4,000mAh","50MP main"],["Edge 50 Pro","2024","6.7\" pOLED 144Hz","Snapdragon 7 Gen 3","4,500mAh","50MP main"]],
  "vivo": [["X200 Pro","2024","6.78\" LTPO AMOLED 120Hz","Dimensity 9400","6,000mAh","50MP + 200MP Zeiss periscope"],["V40","2024","6.78\" curved AMOLED 120Hz","Snapdragon 7 Gen 3","5,500mAh","50MP main"]],
  "Lenovo": [["Legion Y70","2022","6.67\" OLED 144Hz","Snapdragon 8+ Gen 1","5,100mAh","50MP main"],["Legion Phone Duel 2","2021","6.92\" AMOLED 144Hz","Snapdragon 888","5,500mAh","64MP main"]],
  "Infinix": [["Zero 40 5G","2024","6.78\" AMOLED 144Hz","Dimensity 8200 Ultimate","5,000mAh","108MP main"],["Note 40 Pro 5G","2024","6.78\" AMOLED 120Hz","Dimensity 7020","5,000mAh","108MP main"]],
  "Tecno": [["Phantom V Fold2","2024","7.85\" inner LTPO AMOLED","Dimensity 9000+","5,750mAh","50MP main"],["Camon 30 Premier 5G","2024","6.77\" LTPO AMOLED 120Hz","Dimensity 8200 Ultimate","5,000mAh","50MP main"]],
  "Itel": [["Itel S24","2024","6.6\" IPS 90Hz","Helio G91","5,000mAh","108MP main"],["Itel P55 5G","2023","6.6\" IPS 90Hz","Dimensity 6080","5,000mAh","50MP main"]]
};

const X = {
  "Samsung": [["12GB; 256GB-1TB","45W wired, 15W wireless","12MP","Android 15 (One UI 7)","218g"],["12GB; 256GB-1TB","25W wired, 15W wireless","10MP + 4MP under display","Android 14 (One UI 6.1.1)","239g"]],
  "Xiaomi": [["12/16GB; 256GB-1TB","90W wired, 80W wireless","32MP","Android 15 (HyperOS 2)","226g"],["12/16GB; 256GB-1TB","90W wired, 50W wireless","32MP","Android 15 (HyperOS 2)","191g"]],
  "Apple": [["8GB; 256GB-1TB","MagSafe up to 25W","12MP","iOS 18","227g"],["8GB; 128-512GB","MagSafe up to 25W","12MP","iOS 18","170g"]],
  "Google": [["16GB; 128GB-1TB","27W wired, 21W wireless","42MP","Android 14","199g"],["8GB; 128/256GB","23W wired, 7.5W wireless","13MP","Android 15","186g"]],
  "Huawei": [["16GB; 512GB/1TB","100W wired, 80W wireless","13MP","HarmonyOS 4.2","226g"],["12GB; 256GB-1TB","88W wired, 50W wireless","13MP","HarmonyOS 4.0","225g"]],
  "Honor": [["12/16GB; 256GB-1TB","100W wired, 80W wireless","50MP","Android 15 (MagicOS 9)","223g"],["12/16GB; 256GB-1TB","66W wired, 50W wireless","40MP","Android 14 (MagicOS 8)","226g"]],
  "Nokia": [["4/6/8GB; 128GB","20W wired","8MP","Android 13","193g"],["6GB; 128GB","18W wired","8MP","Android 12","231g"]],
  "OPPO": [["12/16GB; 256GB-1TB","80W wired, 50W wireless","32MP","Android 15 (ColorOS 15)","215g"],["12GB; 256/512GB","80W wired","50MP","Android 14 (ColorOS 14.1)","180g"]],
  "Sony": [["12/16GB; 256/512GB","30W wired, 15W wireless","12MP","Android 14","192g"],["6/8GB; 128GB","30W wired","8MP","Android 14","164g"]],
  "Realme": [["12/16GB; 256GB-1TB","120W wired","16MP","Android 15 (Realme UI 6)","223g"],["8/12GB; 256/512GB","80W wired","32MP","Android 14 (Realme UI 5)",""]],
  "LG": [["6/8GB; 128GB","25W wired, 9W wireless","16MP","Android 10","180g"],["8GB; 128/256GB","25W wired, 10W wireless","32MP pop-up","Android 10","260g"]],
  "OnePlus": [["12/16/24GB; 256GB-1TB","100W wired, 50W wireless","32MP","Android 15 (OxygenOS 15)","210g"],["12/16GB; 256/512GB","100W wired, 50W wireless","32MP","Android 14 (OxygenOS 14)","220g"]],
  "HTC": [["12GB; 256/512GB","30W wired","50MP","Android 14",""],["8GB; 128GB","30W wired","32MP","Android 12",""]],
  "Nothing": [["12/16GB; 256/512GB","65W wired, 15W wireless","50MP","Android 15 (Nothing OS 3.5)","218g"],["8/12GB; 128/256GB","45W wired","32MP","Android 14 (Nothing OS 2.5)","190g"]],
  "Motorola": [["12GB; 256/512GB","45W wired, 15W wireless","32MP","Android 14","189g"],["12GB; 256/512GB","125W wired, 50W wireless","50MP","Android 14","186g"]],
  "vivo": [["12/16GB; 256GB-1TB","90W wired, 30W wireless","32MP","Android 15","223g"],["8/12GB; 256/512GB","80W wired","50MP","Android 14 (Funtouch OS 14)","190g"]],
  "Lenovo": [["8/12/16GB; 128-512GB","68W wired","16MP","Android 12",""],["12/16/18GB; 128-512GB","90W wired","44MP pop-up","Android 11","259g"]],
  "Infinix": [["8/12GB; 256GB","45W wired, 20W wireless","50MP","Android 14 (XOS 14.5)",""],["8/12GB; 256GB","45W wired, 20W wireless","32MP","Android 14 (XOS 14)",""]],
  "Tecno": [["12GB; 256/512GB","70W wired, 50W wireless","32MP","Android 14 (HiOS 14)",""],["12GB; 512GB","70W wired, 50W wireless","50MP","Android 14 (HiOS 14)",""]],
  "Itel": [["8GB; 256GB","18W wired","50MP","Android 14",""],["6/8GB; 128/256GB","18W wired","8MP","Android 13",""]]
};

const IM = ["1573930767476-405fa79dc359","1561474119-1b76f3a79816","1754762372302-7e6a3d79a666","1758218118907-a55daaa572c0"];
const SP = {"Galaxy S25 Ultra":"1738830256741-5bc3d0d1571c","iPhone 16 Pro Max":"1739617357263-634f94806fbe","Samsung":"1738830256741-5bc3d0d1571c","Apple":"1739617357263-634f94806fbe"};

const DATA = [
  {id:"honor-magic9-pro-max-review",t:"Honor Magic9 Pro Max review",cat:"reviews",tag:"Review",d:"24 Nov 2026",s:"8.9",c:0,x:"Flagship camera system, bright display and a big battery, tested in daily use.",
   sp:{Display:"6.8-inch LTPO OLED, 120Hz",Chipset:"Flagship octa-core",Battery:"6,000mAh, fast charging","Main camera":"50MP + zoom + ultrawide",Software:"Android-based Honor UI"},
   b:["The Magic9 Pro Max is built around its camera island, and it shows. Photos stay sharp in daylight and hold up well after dark.","The display is bright outdoors and smooth in everyday scrolling. Battery life comfortably lasts a full day with heavy use.","Verdict: a strong flagship for photography fans, with a high price as the main drawback."]},
  {id:"xiaomi-18-pro-review",t:"Xiaomi 18 Pro review",cat:"reviews",tag:"Review",d:"20 Nov 2026",s:"8.7",c:1,x:"Fast chipset, quick charging and a refined camera, compared against its rivals.",
   sp:{Display:"6.5-inch OLED, 120Hz",Chipset:"Flagship octa-core",Battery:"5,500mAh, fast charging","Main camera":"50MP triple setup",Software:"HyperOS"},
   b:["The 18 Pro focuses on speed: performance is excellent and charging takes under an hour.","Camera colors are natural and video is steady. The software has a few extra apps you may want to remove.","Verdict: great value among flagships."]},
  {id:"xiaomi-18-pro-max-review",t:"Xiaomi 18 Pro Max review",cat:"reviews",tag:"Review",d:"18 Nov 2026",s:"8.8",c:1,x:"The top Xiaomi model with the best screen and zoom camera of the lineup.",
   sp:{Display:"6.9-inch OLED, 120Hz",Chipset:"Flagship octa-core",Battery:"6,000mAh, fast charging","Main camera":"50MP + periscope zoom",Software:"HyperOS"},
   b:["The Pro Max adds a larger screen and a longer zoom lens over the Pro.","It is heavier, but battery life and speakers are better too.","Verdict: pick it if zoom photos matter to you."]},
  {id:"oneplus-pad-go-2r-review",t:"OnePlus Pad Go 2r review",cat:"reviews",tag:"Review",d:"9 Dec 2026",s:"8.0",c:2,x:"Budget tablet with a 12.6-inch 90Hz display and a big battery, tested.",
   sp:{Display:"12.6-inch LCD, 90Hz",Battery:"11,000mAh",Accessory:"Bundled stylus",Software:"OxygenOS"},
   b:["A large, smooth screen at a budget price makes this a solid media and note-taking tablet.","The stylus is included, which is rare at this price.","Verdict: good value for students and families."]},
  {id:"oneplus-pad-go-2r-launches",t:"OnePlus Pad Go 2r launches with 12.6-inch 90Hz display",cat:"news",tag:"News",d:"9 Dec 2026",c:2,x:"A budget tablet with a big screen, bundled stylus and an 11,000mAh battery.",b:["OnePlus has announced the Pad Go 2r, a budget tablet aimed at students and home users.","It has a 12.6-inch 90Hz display, a bundled stylus and an 11,000mAh battery. Local pricing and availability will be shared soon."]},
  {id:"flagships-expected-pakistan",t:"New flagship phones expected in Pakistan next month",cat:"news",tag:"News",d:"8 Dec 2026",c:3,x:"Which models are coming to local stores, and what price range to expect.",b:["Several flagship phones are expected in local stores next month.","Prices are not final. We will update this story when official numbers arrive."]},
  {id:"software-update-camera-modes",t:"Upcoming software update brings new camera modes",cat:"news",tag:"News",d:"7 Dec 2026",c:4,x:"A rollout schedule for supported phones and the features worth updating for.",b:["The update adds new night and portrait modes and improves camera launch speed.","It rolls out in stages, so your phone may get it a few weeks after others."]},
  {id:"why-7000mah-phones-are-common",t:"Battery tech: why 7,000mAh phones are becoming common",cat:"featured",tag:"Featured",d:"5 Dec 2026",c:5,x:"Silicon-carbon cells explained in simple words, with real phones that use them.",b:["Newer silicon-carbon batteries store more energy in the same space, so phones can stay thin and still last two days.","Look for the battery size and the charging speed together. A big battery with slow charging can feel inconvenient."]},
  {id:"best-phones-under-60000",t:"Best phones under Rs. 60,000 right now",cat:"featured",tag:"Featured",d:"2 Dec 2026",c:0,x:"Our picks for camera, gaming, battery life and all-round value.",b:["Pick by what matters most: camera, gaming or battery.","Check warranty and PTA status before you buy."]},
  {id:"flagship-camera-comparison",t:"Camera showdown: flagship phones compared side by side",cat:"featured",tag:"Featured",d:"28 Nov 2026",c:3,x:"Same scenes, same light. We compare main, zoom and low-light results.",b:["We shot the same scenes in daylight, indoors and at night with each phone.","Color style differs more than detail: some phones are warm and punchy, others neutral."]}
];

const NAV_ITEMS = [
  { href: "index.html", label: "Home", key: "home" },
  { href: "categories.html", label: "Categories", key: "categories" },
  { href: "index.html#reviews", label: "Reviews", key: "reviews" },
  { href: "index.html#news", label: "News", key: "news" },
  { href: "index.html#featured", label: "Featured", key: "featured" }
];
