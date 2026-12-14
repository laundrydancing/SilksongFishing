// Journal order and IDs from omarbhl. Locations and initial weights from emptySet, build 27278562.
// Each spot holds [location, initial percentage, lure]. First spot is recommended.
const FISH = [
  {"id":"spindlefin","n":1,"en":"Spindlefin","name":"纺鳍","level":"普通","spots":[["双子岛·岛边",27.78,"standard"],["大石柱群·石柱附近",25,"standard"],["咸壳酒馆·酒馆水面",15.15,"standard"]]},
  {"id":"slig","n":2,"en":"Slig","name":"黏液虫","level":"简单","spots":[["溺亡海渊·海带洞窟入口",51.72,"standard"],["纺络湾·西侧",38.46,"standard"],["纺络湾·镇区",32.26,"standard"],["咸壳酒馆·酒馆水面",30.3,"standard"],["腐汁泽·织巢盐水",22.73,"standard"],["双子岛·岛边",22.22,"standard"],["劫掠者堡垒·内部",20,"standard"],["劫掠者堡垒·外围",10.34,"standard"]]},
  {"id":"squibble","n":3,"en":"Squibble","name":"斯奎布幼虫","level":"普通","spots":[["盐沫庄园·庄园水面",45.45,"standard"],["劫掠者堡垒·内部",40,"standard"],["纺络湾·西侧",38.46,"standard"],["劫掠者堡垒·外围",34.48,"standard"],["纺络湾·镇区",32.26,"standard"],["腐汁泽·织巢盐水",22.73,"standard"],["双子岛·岛边",22.22,"standard"]]},
  {"id":"flinnlin","n":4,"en":"Flinnlin","name":"飞鳞","level":"简单","spots":[["纺络湾·外海",100,"standard"],["捕捞者木筏·木筏旁",68.42,"standard"],["盐沫庄园·庄园水面",22.73,"standard"],["劫掠者堡垒·外围",20.69,"standard"],["孵育崖",4.55,"standard"]]},
  {"id":"sea-criggle","n":5,"en":"Sea Criggle","name":"海洋克里格","level":"简单","spots":[["蛤咬湾·湾内",32.26,"standard"],["纺络湾·镇区",16.13,"standard"]]},
  {"id":"salt-urchin","n":6,"en":"Salt Urchin","name":"盐海胆","level":"简单","spots":[["蛤咬湾·湾内",32.26,"standard"],["咸壳酒馆·酒馆水面",30.3,"standard"]]},
  {"id":"cuegong","n":7,"en":"Cuegong","name":"丘贡","level":"普通","spots":[["大石柱群·石柱附近",25,"standard"],["盐沫庄园·庄园水面",22.73,"standard"]]},
  {"id":"shell-hermit","n":8,"en":"Shell Hermit","name":"壳隐士","level":"简单","spots":[["尖滩礁·西侧",52.63,"standard"],["尖滩礁·中段",29.63,"standard"],["尖滩礁·东侧",19.05,"standard"]]},
  {"id":"pod-hermit","n":9,"en":"Pod Hermit","name":"荚隐士","level":"普通","spots":[["尖滩礁·东侧",23.81,"standard"],["尖滩礁·中段",18.52,"standard"],["尖滩礁·西侧",15.79,"standard"]]},
  {"id":"cone-hermit","n":10,"en":"Cone Hermit","name":"锥隐士","level":"困难","spots":[["尖滩礁·东侧",47.62,"standard"],["尖滩礁·中段",29.63,"standard"],["尖滩礁·西侧",21.05,"standard"]]},
  {"id":"red-grendis","n":11,"en":"Red Grendis","name":"绯红格伦迪斯","level":"普通","spots":[["孵育崖·上层停船处",68.18,"standard"],["大石柱群·石柱附近",25,"standard"],["蛤咬湾·湾内",16.13,"standard"]]},
  {"id":"plasmified-squibble","n":12,"en":"Plasmified Squibble","name":"生质异化的斯奎布幼虫","level":"普通","spots":[["盐沫庄园·地下室",100,"lifeblood"],["盐沫庄园·庄园水面",100,"lifeblood"],["捕捞者木筏·木筏旁",100,"lifeblood"],["孵育崖",100,"lifeblood"],["加莫加·地下",55.56,"lifeblood"],["加莫加·西侧",50,"lifeblood"],["加莫加·东侧",42.11,"lifeblood"],["加莫加·岛周",27.78,"lifeblood"]]},
  {"id":"watertokk","n":13,"en":"Watertokk","name":"水啄虫","level":"普通","spots":[["加莫加·岛周",55.56,"lifeblood"],["加莫加·西侧",30,"lifeblood"],["加莫加·地下",27.78,"lifeblood"],["加莫加·东侧",21.05,"lifeblood"]]},
  {"id":"plasmella","n":14,"en":"Plasmella","name":"生质埃拉","level":"简单","spots":[["加莫加·缺口左侧",36.84,"lifeblood"],["加莫加·西侧",20,"lifeblood"],["加莫加·地下",16.67,"lifeblood"],["加莫加·岛周",16.67,"lifeblood"]]},
  {"id":"sorsha","n":15,"en":"Sorsha","name":"索莎","level":"普通","spots":[["溺亡海渊·下层",18.18,"standard"],["溺亡海渊·西部",17.86,"standard"],["溺亡海渊·海带洞窟入口",17.24,"standard"],["溺亡海渊·上层",16.67,"standard"],["溺亡海渊·东部",15.62,"standard"]]},
  {"id":"lydra","n":16,"en":"Lydra","name":"莉德拉","level":"简单","spots":[["溺亡海渊·下层",54.55,"standard"],["溺亡海渊·海带洞窟入口",17.24,"standard"],["溺亡海渊·上层",16.67,"standard"],["溺亡海渊·东部",15.62,"standard"],["溺亡海渊·西部",8.93,"standard"]]},
  {"id":"laoma","n":17,"en":"Laoma","name":"劳玛","level":"困难","spots":[["溺亡海渊·西部",53.57,"standard"],["溺亡海渊·东部",46.87,"standard"],["溺亡海渊·下层",7.27,"standard"],["溺亡海渊·上层",6.67,"standard"],["溺亡海渊·海带洞窟入口",3.45,"standard"]]},
  {"id":"sea-gel","n":18,"en":"Sea Gel","name":"海凝胶","level":"简单","spots":[["溺亡海渊·上层",50,"standard"],["溺亡海渊·东部",12.5,"standard"],["溺亡海渊·下层",9.09,"standard"],["溺亡海渊·西部",8.93,"standard"]]},
  {"id":"plasmified-gel","n":19,"en":"Plasmified Gel","name":"生质异化的凝胶","level":"简单","spots":[["溺亡海渊·西部",66.67,"lifeblood"],["溺亡海渊·东部",66.67,"lifeblood"],["溺亡海渊·海带洞窟入口",62.5,"lifeblood"],["溺亡海渊·上层",62.5,"lifeblood"],["溺亡海渊·下层",55.56,"lifeblood"]]},
  {"id":"plasmamor","n":20,"en":"Plasmamor","name":"生质虫","level":"普通","spots":[["溺亡海渊·深处",100,"lifeblood"],["溺亡海渊·下层",44.44,"lifeblood"],["溺亡海渊·海带洞窟入口",37.5,"lifeblood"],["溺亡海渊·上层",37.5,"lifeblood"],["溺亡海渊·西部",33.33,"lifeblood"],["溺亡海渊·东部",33.33,"lifeblood"]]},
  {"id":"grand-sea-gel","n":21,"en":"Grand Sea Gel","name":"巨型海凝胶","level":"普通","spots":[["溺亡海渊·深处",17.24,"standard"]]},
  {"id":"ladys-veil","n":22,"en":"Lady's Veil","name":"贵妇纱虫","level":"困难","spots":[["溺亡海渊·深处",62.07,"standard"]]},
  {"id":"mosspuggle","n":23,"en":"Mosspuggle","name":"苔蒲虫","level":"简单","spots":[["沙噬虫道·竖井底部",22.22,"standard"],["苔藓洞穴·常规池",19.35,"standard"],["阿特拉织巢·织巢水面",16.67,"standard"],["骸冢·常规池",12.82,"standard"]]},
  {"id":"pendralin","n":24,"en":"Pendralin","name":"潘德拉幼虫","level":"普通","spots":[["阿特拉织巢·下层",36.36,"standard"],["苔藓洞穴·常规池",32.26,"standard"],["翠庭·常规池",28.57,"standard"],["阿特拉织巢·织巢水面",27.78,"standard"],["骸冢·常规池",25.64,"standard"],["忆廊·翠庭水域",23.81,"standard"],["沙噬虫道·竖井底部",11.11,"standard"]]},
  {"id":"chask","n":25,"en":"Chask","name":"恰斯克","level":"简单","spots":[["沙噬虫道·竖井底部",29.63,"standard"],["苔藓洞穴·常规池",9.68,"standard"],["阿特拉织巢·织巢水面",8.33,"standard"],["骸冢·常规池",7.69,"standard"],["髓骨洞窟·右侧",22.22,"lava"],["髓骨洞窟·左侧",14.29,"lava"],["髓骨洞窟·下层",13.64,"lava"],["髓骨洞窟·织巢一侧",13.64,"lava"],["远野·左侧",11.11,"lava"]],"poolNotes":[["通用熔岩池",11.11,"lava"]]},
  {"id":"marrowmunda","n":26,"en":"Marrowmunda","name":"髓丘虫","level":"简单","spots":[["髓骨洞窟·左侧",28.57,"lava"],["髓骨洞窟·右侧",11.11,"lava"],["深坞·上层",7.5,"lava"]],"poolNotes":[["通用熔岩池",11.11,"lava"]]},
  {"id":"borne","n":27,"en":"Borne","name":"博恩","level":"困难","spots":[["髓骨洞窟·右侧",22.22,"lava"],["髓骨洞窟·左侧",17.86,"lava"],["髓骨洞窟·下层",13.64,"lava"],["髓骨洞窟·织巢一侧",13.64,"lava"],["深坞·上层",7.5,"lava"]],"poolNotes":[["通用熔岩池",11.11,"lava"]]},
  {"id":"chuttle","n":28,"en":"Chuttle","name":"熔甲虫","level":"普通","spots":[["髓骨洞窟·下层",22.73,"lava"],["髓骨洞窟·织巢一侧",22.73,"lava"],["深坞·中层",21.05,"lava"],["深坞·下层",14.29,"lava"],["远野·左侧",13.89,"lava"],["深坞·上层",12.5,"lava"],["髓骨洞窟·右侧",8.33,"lava"],["远野·中段",3.85,"lava"],["远野·右侧",3.85,"lava"],["髓骨洞窟·左侧",3.57,"lava"]],"poolNotes":[["通用熔岩池",11.11,"lava"]]},
  {"id":"gem-chuttle","n":29,"en":"Gem Chuttle","name":"宝甲虫","level":"困难","spots":[["深坞·下层",28.57,"lava"],["深坞·中层",13.16,"lava"],["髓骨洞窟·下层",4.55,"lava"],["髓骨洞窟·织巢一侧",4.55,"lava"]],"poolNotes":[["通用熔岩池",11.11,"lava"]]},
  {"id":"lavaslig","n":30,"en":"Lavaslig","name":"熔岩蛞蝓幼虫","level":"简单","spots":[["深坞·下层",28.57,"lava"],["深坞·中层",26.32,"lava"],["深坞·上层",20,"lava"],["远野·左侧",5.56,"lava"]],"poolNotes":[["通用熔岩池",11.11,"lava"]]},
  {"id":"skurklin","n":31,"en":"Skurklin","name":"斯库克林","level":"简单","spots":[["远野·中段",19.23,"lava"],["远野·右侧",19.23,"lava"],["远野·左侧",13.89,"lava"]],"poolNotes":[["通用熔岩池",11.11,"lava"]]},
  {"id":"salornia","n":32,"en":"Salornia","name":"萨罗尼亚","level":"困难","spots":[["远野边际·古兽骸骨洞窟",55.56,"standard"]]},
  {"id":"greyleaf","n":33,"en":"Greyleaf","name":"灰叶虫","level":"简单","spots":[["灰沼·高处",28.57,"standard"],["灰沼·低处",26.67,"standard"],["灰沼·鸦虫水域",20.83,"standard"],["灰沼·常规池",11.76,"standard"],["火灵竹丛·与灰沼交界",8.7,"standard"],["壳木林·常规池",3.45,"standard"]]},
  {"id":"raggle","n":34,"en":"Raggle","name":"破布虫","level":"普通","spots":[["灰沼·低处",33.33,"standard"],["灰沼·高处",28.57,"standard"],["灰沼·鸦虫水域",20.83,"standard"],["灰沼·鸦虫房间",20.83,"standard"],["灰沼·常规池",11.76,"standard"]]},
  {"id":"squarb","n":35,"en":"Squarb","name":"斯奎霸","level":"困难","spots":[["灰沼·鸦虫水域",41.67,"standard"],["灰沼·鸦虫房间",41.67,"standard"],["灰沼·常规池",11.76,"standard"],["灰沼·低处",3.33,"standard"]]},
  {"id":"ooglig","n":36,"en":"Ooglig","name":"乌格利","level":"困难","spots":[["火灵竹丛·与灰沼交界",43.48,"standard"],["灰沼·常规池",11.76,"standard"]]},
  {"id":"pondpollo","n":37,"en":"Pondpollo","name":"滑水者幼虫","level":"普通","spots":[["壳木林·低处",37.04,"standard"],["忆廊·壳木林水域",34.78,"standard"],["壳木林·下方水域",34.48,"standard"],["壳木林·常规池",17.24,"standard"]]},
  {"id":"splinterswim","n":38,"en":"Splinterswim","name":"水生碎裂者","level":"普通","spots":[["壳木林·下方水域",34.48,"standard"],["壳木林·高处",28.57,"standard"],["忆廊·壳木林水域",21.74,"standard"],["壳木林·常规池",17.24,"standard"],["壳木林·低处",7.41,"standard"]]},
  {"id":"mandara","n":39,"en":"Mandara","name":"曼达拉","level":"普通","spots":[["壳木林·高处",28.57,"standard"],["壳木林·低处",18.52,"standard"],["壳木林·常规池",17.24,"standard"],["灰沼·常规池",11.76,"standard"]]},
  {"id":"servitor-lis","n":40,"en":"Servitor Lis","name":"仆从利斯","level":"普通","spots":[["阿特拉织巢·下层",45.45,"standard"],["腐汁泽·织巢盐水",36.36,"standard"],["腐汁泽·织巢水域",34.48,"standard"]]},
  {"id":"gildspindle","n":41,"en":"Gildspindle","name":"镀金纺鳍","level":"困难","spots":[["圣堡·塔楼高处",30.3,"standard"],["圣堡·塔楼低处",28.57,"standard"]]},
  {"id":"engel","n":42,"en":"Engel","name":"天使鳍","level":"困难","spots":[["圣堡·塔楼高处",24.24,"standard"],["圣堡·塔楼低处",8.57,"standard"]]},
  {"id":"smelg","n":43,"en":"Smelg","name":"斯梅格","level":"普通","spots":[["大熔釜·核心",29.41,"lava"],["大熔釜·常规池",13.16,"lava"]]},
  {"id":"shardfin","n":44,"en":"Shardfin","name":"碎甲鳍","level":"普通","spots":[["远野·中段",38.46,"lava"],["远野·右侧",38.46,"lava"],["大熔釜·核心",29.41,"lava"],["大熔釜·常规池",13.16,"lava"]]},
  {"id":"crust-urchin","n":45,"en":"Crust Urchin","name":"硬壳海胆","level":"简单","spots":[["罪石牢狱·牢内",40,"standard"]]},
  {"id":"okara-kara","n":46,"en":"Okara-kara","name":"奥卡拉卡拉","level":"普通","spots":[["雪灵山·低处",45.45,"standard"],["雪灵山·中段",34.78,"standard"],["雪灵山·核心",20.83,"standard"],["雪灵山·常规池",20,"standard"],["雪灵山·高处",11.76,"standard"]]},
  {"id":"mneminite","n":47,"en":"Mneminite","name":"涅米奈特","level":"简单","spots":[["雪灵山·高处",39.22,"standard"],["雪灵山·中段",21.74,"standard"],["雪灵山·核心",20.83,"standard"],["雪灵山·常规池",20,"standard"],["雪灵山·低处",9.09,"standard"]]},
  {"id":"mnemonodite","n":48,"en":"Mnemonodite","name":"巨型涅米奈特","level":"简单","spots":[["雪灵山·核心",41.67,"standard"],["雪灵山·常规池",20,"standard"],["雪灵山·高处",9.8,"standard"]]},
  {"id":"scutter","n":49,"en":"Scutter","name":"疾走虫","level":"简单","spots":[["火灵竹丛·与灰沼交界",34.78,"standard"],["罪石牢狱·牢内",20,"standard"],["忆廊·壳木林水域",17.39,"standard"],["壳木林·下方水域",17.24,"standard"],["阿特拉织巢·织巢水面",13.89,"standard"],["灰沼·常规池",11.76,"standard"],["灰沼·高处",8.57,"standard"],["壳木林·高处",8.57,"standard"],["壳木林·低处",7.41,"standard"],["灰沼·低处",6.67,"standard"],["罪途·低处",6.06,"standard"],["壳木林·常规池",5.17,"standard"],["罪途·中段",3.57,"standard"],["罪途·高处",2.94,"standard"]],"poolNotes":[["纺络通用池",100,"standard"],["通用沼泽池",9.09,"standard"]]},
  {"id":"mucklip","n":50,"en":"Mucklip","name":"泥唇虫","level":"困难","spots":[["罪途·低处",30.3,"standard"],["罪途·中段",28.57,"standard"],["罪途·高处",23.53,"standard"],["腐汁泽·低处",10.91,"standard"]],"poolNotes":[["通用沼泽池",9.09,"standard"]]},
  {"id":"squittle","n":51,"en":"Squittle","name":"沼栖飞蚋幼虫","level":"普通","spots":[["腐汁泽·低处",36.36,"standard"],["腐汁泽·高处",35.71,"standard"],["腐汁泽·织巢水域",27.59,"standard"],["腐汁泽·牢笼外围",13.04,"standard"]],"poolNotes":[["通用沼泽池",9.09,"standard"]]},
  {"id":"morg","n":52,"en":"Morg","name":"莫格","level":"普通","spots":[["罪途·中段",35.71,"standard"],["罪途·高处",29.41,"standard"],["腐汁泽·牢笼外围",21.74,"standard"],["罪途·低处",18.18,"standard"],["腐汁泽·低处",18.18,"standard"],["腐汁泽·高处",17.86,"standard"],["腐汁泽·织巢水域",17.24,"standard"],["腐殖渠·低处",12.5,"standard"],["腐殖渠·高处",11.54,"standard"]],"poolNotes":[["通用沼泽池",9.09,"standard"]]},
  {"id":"scradlug","n":53,"en":"Scradlug","name":"沼蛆幼虫","level":"普通","spots":[["腐汁泽·牢笼区",62.5,"standard"],["腐汁泽·牢笼外围",26.09,"standard"]],"poolNotes":[["通用沼泽池",9.09,"standard"]]},
  {"id":"golsac","n":54,"en":"Golsac","name":"金囊虫","level":"困难","spots":[["腐汁泽·高处",14.29,"standard"],["腐殖渠·低处",8.33,"standard"],["腐殖渠·高处",3.85,"standard"],["腐汁泽·低处",1.82,"standard"]],"poolNotes":[["通用沼泽池",9.09,"standard"]]},
  {"id":"spit-squittle","n":55,"en":"Spit Squittle","name":"酸涎飞蚋幼虫","level":"困难","spots":[["腐殖渠·高处",38.46,"standard"],["腐殖渠·低处",33.33,"standard"]],"poolNotes":[["通用沼泽池",9.09,"standard"]]},
  {"id":"gorrag","n":56,"en":"Gorrag","name":"戈拉格","level":"困难","spots":[["腐殖渠·高处",23.08,"standard"],["腐殖渠·低处",20.83,"standard"]],"poolNotes":[["通用沼泽池",9.09,"standard"]]},
  {"id":"whitewing","n":57,"en":"Whitewing","name":"白翼虫","level":"普通","spots":[["苍湖·下行水域",40,"standard"],["夏克拉师父洞窟·外围",35.29,"standard"],["远野边际·古兽骸骨洞窟",27.78,"standard"],["苍湖·常规池",22.73,"standard"],["夏克拉师父洞窟·内部",11.11,"standard"]]},
  {"id":"fleur","n":58,"en":"Fleur","name":"芙蕾","level":"困难","spots":[["苍湖·常规池",45.45,"standard"],["苍湖·下行水域",20,"standard"]]},
  {"id":"floonid","n":59,"en":"Floonid","name":"芙露虫","level":"困难","spots":[["夏克拉师父洞窟·外围",35.29,"standard"],["苍湖·下行水域",32,"standard"],["夏克拉师父洞窟·内部",27.78,"standard"],["苍湖·常规池",22.73,"standard"]]},
  {"id":"greenleaf","n":60,"en":"Greenleaf","name":"绿叶虫","level":"普通","spots":[["忆廊·翠庭水域",47.62,"standard"],["翠庭·常规池",35.71,"standard"]]}
];
// Original file names are kept for attribution. Null means no map is available.
const AREA_MAPS = {
  "纺络湾": {
    "id": "pharloom-bay-zoomed-out",
    "file": "Pharloom Bay Zoomed Out.png"
  },
  "孵育崖": {
    "id": "reelers-raft",
    "file": "Seaswimmer Map.png"
  },
  "双子岛": {
    "id": "twin-isles",
    "file": "Twin Isles Map Marked.png"
  },
  "蛤咬湾": {
    "id": "clambite-cove",
    "file": "Clambite Cove Map Marked.png"
  },
  "咸壳酒馆": {
    "id": "the-salty-shell",
    "file": "The Salty Shell Map Marked.png"
  },
  "大石柱群": {
    "id": "the-pillars",
    "file": "The Pillars Map Marked.png"
  },
  "尖滩礁": {
    "id": "sharpshoal-reef",
    "file": "Sharpshoal Reef Map Marked.png"
  },
  "劫掠者堡垒": {
    "id": "scourers-fort",
    "file": "Scourer's Fort Map Marked.png"
  },
  "盐沫庄园": {
    "id": "saltbreak-manor",
    "file": "Saltbreak Manor Map Marked.png"
  },
  "捕捞者木筏": {
    "id": "reelers-raft",
    "file": "Seaswimmer Map.png"
  },
  "加莫加": {
    "id": "gamorga",
    "file": "Gamorga Map Marked.png"
  },
  "溺亡海渊": {
    "id": "drowned-depths",
    "file": "Drowned Depths Map Marked.png"
  },
  "苔藓洞穴": {
    "id": "moss-grotto",
    "file": "Moss Grotto Map Clean.png"
  },
  "骸冢": {
    "id": "bonegrave",
    "file": "Bonegrave Map Clean.png"
  },
  "沙噬虫道": {
    "id": "wormways",
    "file": "Wormways Map Clean.png"
  },
  "阿特拉织巢": {
    "id": "weavenest-atla",
    "file": "Weavenest Atla Map Clean.png"
  },
  "髓骨洞窟": {
    "id": "the-marrow",
    "file": "The Marrow Map Clean.png"
  },
  "深坞": {
    "id": "deep-docks",
    "file": "Deep Docks Map Clean.png"
  },
  "远野": {
    "id": "far-fields",
    "file": "Far Fields Map Clean.png"
  },
  "远野边际": {
    "id": "mapshot-ss-sprintmaster-swift-01",
    "file": "Mapshot SS Sprintmaster Swift 01.png"
  },
  "灰沼": {
    "id": "greymoor",
    "file": "Greymoor Map Clean.png"
  },
  "火灵竹丛": {
    "id": "wisp-thicket",
    "file": "Wisp Thicket Map Clean.png"
  },
  "壳木林": {
    "id": "shellwood",
    "file": "Shellwood Map Clean.png"
  },
  "圣堡": {
    "id": "high-halls",
    "file": "High Halls Map Clean.png"
  },
  "大熔釜": {
    "id": "the-cauldron",
    "file": "The Cauldron Map Clean.png"
  },
  "罪石牢狱": {
    "id": "the-slab",
    "file": "The Slab Map Clean.png"
  },
  "雪灵山": {
    "id": "mount-fay",
    "file": "Mount Fay Map Clean.png"
  },
  "罪途": {
    "id": "sinners-road",
    "file": "Sinner's Road Map Clean.png"
  },
  "腐汁泽": {
    "id": "bilewater",
    "file": "Bilewater Map Clean.png"
  },
  "夏克拉师父洞窟": {
    "id": "mapshot-ss-shakra-trails-end",
    "file": "Mapshot SS Shakra Trail's End.png"
  },
  "腐殖渠": {
    "id": "putrified-ducts",
    "file": "Putrified Ducts Map Clean.png"
  },
  "苍湖": {
    "id": "pale-lake",
    "file": "Pale Lake Map Clean.png"
  },
  "翠庭": {
    "id": "verdania",
    "file": "Verdania Map Clean.png"
  },
  "忆廊": {
    "id": "memorium",
    "file": "Memorium Map Clean.png"
  }
};

const regionOf = s => s.split('·')[0];
const regions = Object.keys(AREA_MAPS);
function groupFish(entries) {
  const groups=new Map(regions.map(r=>[r,[]]));
  for(const f of entries){
    const local=new Map();
    for(const spot of f.matches){
      const area=regionOf(spot[0]);
      if(!local.has(area))local.set(area,[]);
      local.get(area).push(spot);
    }
    for(const [area,spots] of local)groups.get(area).push({...f,spot:spots[0],local:spots});
  }
  return [...groups].filter(([,fish])=>fish.length);
}


