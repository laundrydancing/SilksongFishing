const assert = require('node:assert/strict');
const {existsSync,readFileSync} = require('node:fs');
const {createCipheriv} = require('node:crypto');
const {test} = require('node:test');
const {FISH,AREA_MAPS,groupFish,WIKI_CODES,parseSaveBytes,mapCatches} = new Function('aesjs',
  readFileSync('data.js','utf8')+'\n'+readFileSync('save.js','utf8')+
  '\nreturn {FISH,AREA_MAPS,groupFish,WIKI_CODES,parseSaveBytes,mapCatches};'
)(require('./assets/aes.js'));
const json = data=>Buffer.from(JSON.stringify(data));
const fixture={playerData:{
  version:'1.1',playTime:7200,hasLavaLure:true,HasLocketLure:false,
  ReelbugsDeposited:{savedData:[
    {Name:'Reelbug Spindle',Data:{IsDeposited:true}},
    {Name:'Sea Crab',Data:{IsDeposited:false}},
    {Name:'Hermit Point',Data:{IsDeposited:true}}
  ]},
  Collectables:{savedData:[
    {Name:'Reelbug Spindle',Data:{Amount:4}},
    {Name:'Reelbug Worm',Data:{Amount:0,AmountWhileHidden:1}},
    {Name:'Reelbug Sea Slug',Data:{Amount:2}},
    {Name:'Unrelated',Data:{Amount:2}},
    {Name:'Reelbug Unknown',Data:{Amount:1}}
  ]}
}};
function encrypt(data){
  const cipher=createCipheriv('aes-256-ecb',Buffer.from('UKu52ePUBwetZ9wNX88o54dnfKRu0T1l'),null);
  const b64=Buffer.concat([cipher.update(json(data)),cipher.final()]).toString('base64');
  const prefix=[];
  let n=b64.length;
  while(n>=128){prefix.push((n&127)|128);n>>>=7;}
  return Buffer.concat([Buffer.alloc(22),Buffer.from([...prefix,n]),Buffer.from(b64),Buffer.from([11])]);
}
test('journal and assets',()=>{
  const ids=new Set(Object.values(WIKI_CODES));
  assert.equal(ids.size,60);
  assert.equal(FISH.length,60);
  FISH.forEach(({n,id,spots},i)=>{
    assert.equal(n,i+1);assert(ids.delete(id));
    assert.equal(readFileSync('assets/wiki/'+id+'.png').toString('ascii',1,4),'PNG');
    assert(spots.length&&spots.every(([s,p,b])=>s&&p>0&&p<=100&&['lava','lifeblood','standard'].includes(b)));
  });
  assert.equal(FISH.flatMap(f=>f.spots).length,250);
  const notes=FISH.flatMap(f=>f.poolNotes||[]);
  assert.equal(notes.length,16);
  assert.deepEqual(new Set(notes.map(([s])=>s)),new Set(['通用熔岩池','通用沼泽池','纺络通用池']));
  assert.deepEqual(['standard','lava','lifeblood'].map(b=>FISH.filter(f=>f.spots.some(s=>s[2]===b)).length),[47,9,5]);
});
test('All regions have local maps, with Hatchery Rock and Reeler’s Raft sharing one',()=>{
  const regions=new Set(FISH.flatMap(f=>f.spots.map(([s])=>s.split('·')[0])));
  assert.equal(regions.size,34);
  assert.deepEqual(AREA_MAPS['孵育崖'],AREA_MAPS['捕捞者木筏']);
  assert.deepEqual(FISH.filter(f=>f.spots.some(([s])=>s.startsWith('孵育崖'))).map(f=>f.n),[4,11,12]);
  assert.equal(FISH[13].spots[0][0],'加莫加·缺口左侧');
  for(const [name,map] of Object.entries(AREA_MAPS)){
    assert(regions.delete(name));
    assert.equal(readFileSync('assets/regions/'+map.id+'.png').toString('ascii',1,4),'PNG');
  }
  assert.equal(regions.size,0);
  assert.equal(FISH[27].spots[0][0],'髓骨洞窟·下层');
});
test('Red Crab is verified as #11 for both inventory and board',()=>{
  const playerData={Collectables:{savedData:[{Name:'Reelbug Red Crab',Data:{Amount:1}}]}};
  for(const status of ['held','deposited']){
    const {entries}=parseSaveBytes(json({playerData}),'user1.dat');
    assert.equal(entries.length,1);
    assert.equal(entries[0].bag,1);
    assert.equal(entries[0].deposited,status==='deposited');
    assert.equal(entries[0].fishId,FISH[10].id);
    playerData.ReelbugsDeposited={savedData:[{Name:'Red Crab',Data:{IsDeposited:true}}]};
  }
});
test('60 save names match Wiki internal names across board and inventory',()=>{
  const names=[
    'Spindle','Sea Slug','Prawn Baby','Flit','Sea Crab','Urchin','Cucumber','Hermit Basic','Hermit Pod','Hermit Point',
    'Red Crab','Blue Prawn','Blue Tock','Deep Jelly','Seahorse','Worm','Kelp Jelly','Jelly','Blue Jelly','Deep Worm',
    'Grand Jelly','Deep Fly','Moss','Dragonfly','Bone Worm Tiny','Bone Basic','Bone Worm','Rock','Rock Glow','Tar Slug',
    'Bone Urchin','Sail','Redleaf','Greyrag','Chunky','Wispcroak','Pondskater','Stick Insect','Kite','Servitor',
    'Gold Spindle','Angel','Cauldron Bug','Shardswimmer','Coralnut','Iceshard','Iceflake','Grand Iceflake','Scuttler','Mucklip',
    'Mosquito Larva','Swamp Worm','Muckbaby','Goldsack','Mosquito Spit Larva','Gourd','Redwing','White Flit','Long Kite','Cloverleaf'
  ];
  const playerData={
    ReelbugsDeposited:{savedData:Object.keys(WIKI_CODES).map(Name=>({Name,Data:{IsDeposited:true}}))},
    Collectables:{savedData:names.map((n,i)=>({Name:'Reelbug '+n,Data:{Amount:i+1}}))}
  };
  const {entries}=parseSaveBytes(json({playerData}),'test.json');
  assert.equal(entries.length,60);
  const progress=mapCatches(entries);
  for(const f of FISH) assert.deepEqual(progress[f.id],{status:'deposited',bag:f.n},f.name);
});
test('deposits affect collection status but never increase the bag count',()=>{
  for(const deposited of [true,false,undefined]) for(const bag of [0,1,5]){
    const Name='Reelbug Grand Iceflake';
    const playerData={
      ReelbugsDeposited:{savedData:[{Name,Data:{IsDeposited:deposited,HasSeenInRelicBoard:true}}]},
      Collectables:{savedData:[{Name,Data:{Amount:bag,AmountWhileHidden:9}}]}
    };
    const {entries}=parseSaveBytes(json({playerData}),'test.json');
    const entry=mapCatches(entries).mnemonodite;
    assert.equal(entry?.bag??0,bag);
    assert.equal(entry?.status,deposited?'deposited':bag?'held':undefined);
  }
});
test('PC save, JSON and restore points',()=>{
  const dat=encrypt(fixture);
  for(const bytes of [dat,json(fixture),json({saveGameData:JSON.stringify(fixture)}),json({data:dat.toString('base64')})]){
    const result=parseSaveBytes(bytes,'user1.dat');
    assert.deepEqual(result.entries.map(e=>e.fishId),['spindlefin','cone-hermit','slig',null]);
    assert.deepEqual(result.entries.map(e=>e.bag),[4,0,2,1]);
    assert.equal(result.heldCount,7);
    assert.deepEqual(mapCatches(result.entries),{
      spindlefin:{status:'deposited',bag:4},
      'cone-hermit':{status:'deposited',bag:0},
      slig:{status:'held',bag:2}
    });
    assert.equal(result.depositedCount,2);
    assert.equal(result.playHours,2);
    assert(result.hasLavaLure&&!result.hasLifebloodLure);
  }
});
test('identical stacks both count, even with duplicate board aliases',()=>{
  const playerData={
    ReelbugsDeposited:{savedData:['Cone Hermit','Hermit Point'].map(Name=>({Name,Data:{IsDeposited:true}}))},
    Collectables:{savedData:[3,3].map(Amount=>({Name:'Reelbug Hermit Cone',Data:{Amount}}))}
  };
  const {entries}=parseSaveBytes(json({playerData}),'test.json');
  for(const rows of [entries,entries.slice().reverse()]){
    assert.deepEqual(mapCatches(rows),{'cone-hermit':{status:'deposited',bag:6}});
  }
});
test('all bag rows survive aliases, overrides and repeated preview edits',()=>{
  const playerData={
    Collectables:{savedData:[
      {Name:'Reelbug Sea Slug',Data:{Amount:2}},
      {Name:'RB_SEASLUG',Data:{Amount:3}},
      {Name:'Reelbug Sea Slug',Data:{Amount:2}},
      {Name:'Reelbug Unknown',Data:{Amount:5}}
    ]}
  };
  const bytes=encrypt({playerData});
  const {entries,heldCount}=parseSaveBytes(bytes,'user1.dat');
  assert.equal(heldCount,12);
  assert.deepEqual(mapCatches(entries),{slig:{status:'held',bag:7}});
  const unknown=entries.find(row=>!row.fishId);
  unknown.fishId='slig';
  for(let i=0;i<2;i++) assert.deepEqual(mapCatches(entries),{slig:{status:'held',bag:12}});
  unknown.fishId='';
  assert.equal(mapCatches(entries).slig.bag,7);
  const corrected=parseSaveBytes(bytes,'user1.dat',{Unknown:'slig'});
  assert.deepEqual(mapCatches(corrected.entries),{slig:{status:'held',bag:12}});
});
test('bad input and empty inventory',()=>{
  for(const bad of [Buffer.alloc(10),Buffer.from('{'),json({}),json({playerData:{}}),encrypt(fixture).subarray(0,50)])assert.throws(()=>parseSaveBytes(bad,'user.dat'));
  assert.equal(parseSaveBytes(json({playerData:{Collectables:{savedData:[]}}}),'empty.json').entries.length,0);
});
if(process.argv.includes('--sample')) require('node:fs').writeFileSync('.ref/sample.dat',encrypt(fixture));

test('regional groups keep all local spots and count a species only once per region',()=>{
  for(const best of [false,true]){
    const groups=groupFish(FISH.map(f=>({...f,matches:best?f.spots.slice(0,1):f.spots})));
    const rows=groups.flatMap(([,rows])=>rows);
    assert.equal(groups.length,best?28:34);
    assert.equal(rows.length,best?60:124);
    assert.equal(rows.flatMap(f=>f.local).length,best?60:250);
    assert.equal(new Set(rows.map(f=>f.id)).size,60);
    for(const [area,fish] of groups){
      assert.equal(new Set(fish.map(f=>f.id)).size,fish.length);
      for(const f of fish)assert(f.local.every(([place])=>place.split('·')[0]===area));
    }
  }
});

test('share links use a public site without local paths or private parameters',()=>{
  const site = new Function(readFileSync('share.js','utf8')+';return posterSite')();
  for(const url of ['file:///D:/test/index.html','http://127.0.0.1:5173/','http://localhost:5173/', 'http://192.168.1.5/', 'http://[::1]/','https://name:pwd@example.org/']){
    assert.equal(site('',url),'');
  }
  const publicPage='https://example.org/fishing/index.html?file=private#save';
  assert.equal(site('',publicPage),'https://example.org/fishing/');
  assert.equal(site(publicPage,'file:///D:/test/index.html'),'https://example.org/fishing/');
  const qr=require('./assets/qrcode.js')(0,'M');
  qr.addData(site('',publicPage));
  qr.make();
  assert(qr.getModuleCount()>20);
});

test('offline poster icons are identical to the 60 journal PNGs',()=>{
  const offline={};
  new Function('window',readFileSync('assets/share-icons.js','utf8'))(offline);
  assert.equal(Object.keys(offline.shareIcons).length,FISH.length);
  for(const {id} of FISH){
    assert.equal(offline.shareIcons[id],'data:image/png;base64,'+readFileSync('assets/wiki/'+id+'.png').toString('base64'));
  }
});

function mockPage(storage={getItem:()=>null}){
  const elements = new Map();
  const document = {
    querySelector(key) {
      if(!elements.has(key)) elements.set(key,{value:'',parentElement:{},add(){},addEventListener(){},showModal(){},setAttribute(){}});
      return elements.get(key);
    },
    querySelectorAll:()=>[],addEventListener(){}
  };
  const source=['data.js','save.js','app.js'].map(file=>readFileSync(file,'utf8')).join('\n');
  const ui=new Function('document','window','Option','localStorage',source+'\nreturn {detail,openMap,renderGroups,pages,save,toggle,render,counts,rows:()=>results};')(document,{},class {},storage);
  return {ui,html:key=>document.querySelector(key).innerHTML,field:key=>document.querySelector(key)};
}
test('inventory sorting, hidden zeros, persistence and legacy progress',()=>{
  let saved=JSON.stringify({slig:'held',spindlefin:'deposited'});
  const storage={getItem:()=>saved,setItem:(_,value)=>{saved=value;}};
  const {ui,html,field}=mockPage(storage);
  assert.match(html('#record'),/背包数量 0 只/);
  assert.match(html('#record'),/重新导入/);
  const progress=mapCatches(parseSaveBytes(json(fixture),'test.json').entries);
  progress.slig.bag=12;
  assert.deepEqual(ui.counts(progress),{all:3,deposited:2,held:16,manual:0});
  ui.save(progress);
  for(const first of [[2,1,3,4,5],[1,2,3,4,5]]){
    field('#sort').onclick();
    assert.deepEqual(ui.rows().slice(0,5).map(f=>f.n),first);
    assert.doesNotMatch(html('#catalog')+ui.renderGroups(),/×0|背包数量 0 只/);
    assert.equal((html('#catalog').match(/class="quantity"/g)||[]).length,2);
  }
  ui.detail('spindlefin');
  assert.match(html('#panel'),/class="profile".*class="quantity".*×4<\/span>Spindlefin/);
  assert.doesNotMatch(html('#panel'),/累计钓获|已上交 1 只/);
  ui.detail('cone-hermit');
  assert.doesNotMatch(html('#panel'),/class="quantity"/);
  ui.detail('flinnlin');
  assert.doesNotMatch(html('#panel'),/累计钓获/);
  ui.toggle('flinnlin');
  const reloaded=mockPage(storage);
  assert.doesNotMatch(reloaded.html('#record'),/累计钓获/);
  assert.match(reloaded.html('#record'),/背包数量 16 只/);
  assert.match(reloaded.html('#record'),/手动标记 1 种/);
  assert.match(reloaded.html('#catalog'),/×12/);
});
test('old saved totals migrate to bag quantities without adding deposits or manual marks',()=>{
  const saved=JSON.stringify({
    flinnlin:{status:'deposited',amount:6},slig:{status:'held',amount:2},
    spindlefin:{status:'deposited',amount:1},lydra:{status:'manual',amount:1}
  });
  const {ui,html}=mockPage({getItem:()=>saved});
  assert.match(html('#record'),/背包数量 7 只/);
  ui.detail('flinnlin');
  assert.match(html('#panel'),/×5<\/span>Flinnlin/);
  assert.doesNotMatch(html('#panel'),/累计钓获|已上交 1 只|<p class="tip">[^<]*背包数量/);
  assert.match(html('#panel'),/抓飞鳞小游戏/);
  assert.equal((html('#catalog').match(/class="quantity"/g)||[]).length,2);
});
test('fish details and area markup',()=>{
  const {ui,html}=mockPage();
  for(const f of FISH){
    ui.detail(f.id);
    const panel=html('#panel');
    assert.doesNotMatch(panel,/<details|data-image|hollowknight\.wiki/);
    for(const [name,p] of f.poolNotes||[])assert(panel.includes(name)&&panel.includes('>'+p+'%</b>'));
    if(f.n===11)assert.match(panel,/assets\/regions\/reelers-raft\.png/);
    if(f.n===14)assert.match(panel,/left:52%;top:41%/);
  }
  const groups=ui.renderGroups();
  assert.equal((groups.match(/class="mapPreview"/g)||[]).length,34);
  assert.match(groups,/id="area-孵育崖"/);
  ui.openMap('加莫加');
  assert.match(html('#atlas'),/缺口左侧/);
  assert.doesNotMatch(html('#atlas'),/href=/);
  const index=readFileSync('index.html','utf8');
  assert.match(index,/id="record"[^]*?<section class="toolbar"[^]*?id="sort"[^]*?<\/section>/);
  assert.doesNotMatch(index,/升序/);
  assert.match(index,/<footer>[^]*?id="reset"[^]*?data-open="support"[^]*?<\/footer>/);
  assert.doesNotMatch(index,/<header>[^]*?data-open="support"[^]*?<\/header>/);
  ui.pages.support();
  assert.match(html('#panel'),/src="assets\/reward\/reward-qr\.jpg"/);
  assert.match(html('#panel'),/赞赏完全自愿/);
  const reward='assets/reward/reward-qr.jpg';
  if(existsSync(reward)) assert.equal(readFileSync(reward).readUInt16BE(0),0xffd8);
  ui.pages.about();
  assert.ok(html('#panel').includes('href="https://hollowknight.wiki/w/Hollow_Knight_Wiki"'));
});
