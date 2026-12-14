const assert = require('node:assert/strict');
const {existsSync,readFileSync} = require('node:fs');
const {createCipheriv} = require('node:crypto');
const {test} = require('node:test');
const {FISH,AREA_MAPS,groupFish,CODENAME_MAP,parseSaveBytes} = new Function(
  readFileSync('data.js','utf8')+'\n'+readFileSync('save.js','utf8')+
  '\nreturn {FISH,AREA_MAPS,groupFish,CODENAME_MAP,parseSaveBytes};'
)();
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
  const ids=new Set(Object.values(CODENAME_MAP).map(([id])=>id));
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
    assert.equal(entries[0].confidence,'confident');
    assert.equal(entries[0].status,status);
    assert.equal(entries[0].fishId,FISH[10].id);
    playerData.ReelbugsDeposited={savedData:[{Name:'Red Crab',Data:{IsDeposited:true}}]};
  }
});
test('PC save, JSON and restore points',()=>{
  const dat=encrypt(fixture);
  for(const bytes of [dat,json(fixture),json({saveGameData:JSON.stringify(fixture)}),json({data:dat.toString('base64')})]){
    const result=parseSaveBytes(bytes,'user1.dat');
    assert.deepEqual(result.entries.map(e=>e.fishId),['spindlefin','cone-hermit','slig',null]);
    assert.equal(result.entries[2].amount,2);
    assert.equal(result.depositedCount,2);
    assert.equal(result.playHours,2);
    assert(result.hasLavaLure&&!result.hasLifebloodLure);
  }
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

test('fish details and area markup',()=>{
  const elements = new Map();
  const document = {
    querySelector(key) {
      if(!elements.has(key)) elements.set(key,{value:'',parentElement:{},add(){},addEventListener(){},showModal(){}});
      return elements.get(key);
    },
    querySelectorAll:()=>[],addEventListener(){}
  };
  const source=['data.js','save.js','app.js'].map(file=>readFileSync(file,'utf8')).join('\n');
  const ui=new Function('document','window','Option','localStorage',source+'\nreturn {detail,openMap,renderGroups,pages};')(document,{},class {},{getItem:()=>null});
  const html=key=>document.querySelector(key).innerHTML;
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
