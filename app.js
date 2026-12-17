"use strict";
const $ = selector => document.querySelector(selector);
const paths = {
  share:'M8 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0M22 5a3 3 0 1 1-6 0 3 3 0 1 1 6 0M22 19a3 3 0 1 1-6 0 3 3 0 1 1 6 0M8 11l8-5M8 13l8 5',
  download:'M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5',
  coffee:'M3 9h14v6a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5zM17 10h2a3 3 0 0 1 0 6h-2M6 3v2m4-2v2m4-2v2',
  map:'M3 5l6-2 6 2 6-2v16l-6 2-6-2-6 2zM9 3v16m6-14v16',
  book:'M12 6Q8 3 2 5v15q6-2 10 1 4-3 10-1V5q-6-2-10 1v15',
  trophy:'M7 3h10v7a5 5 0 0 1-10 0zM7 5H2q0 7 6 7m9-7h5q0 7-6 7m-4 3v5m-5 1h10',
  info:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 11v6m0-10v.5',
  upload:'M12 15V3m-5 5 5-5 5 5M4 14v5a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-5',
  folder:'M2 18V6a2 2 0 0 1 2-2h5l3 3h8a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2ZM2 10h20',
  search:'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0m-2 5 6 6',
  grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
  list:'M8 5h13M8 12h13M8 19h13M3 5h.5M3 12h.5M3 19h.5',
  sort:'M4 5h10M4 10h7M4 15h4M18 4v16m-4-4 4 4 4-4',
  pin:'M20 10q0 5-8 12-8-7-8-12a8 8 0 0 1 16 0M15 10a3 3 0 1 1-6 0 3 3 0 0 1 6 0',
  check:'M5 12l5 5L20 7',close:'M6 6l12 12M6 18 18 6',up:'M5 12l7-7 7 7M12 5v15'
};
const icon = name => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${paths[name]}"/></svg>`;
document.querySelectorAll('[data-icon]').forEach(el=>el.outerHTML=icon(el.dataset.icon));
const escapeHTML = text => String(text).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const lures = {standard:'普通饵',lava:'熔岩饵',lifeblood:'蓝血饵'};
const bait = k => `<span class="bait ${k}"><img alt="" src="assets/${k==='standard'?'linecaster':k}-lure-icon.webp">${lures[k]}</span>`;
const levels = {简单:[2,2],普通:[1,1],困难:[0.65,0.8]};
const difficulty = level => `<span class="diff" data-d="${level}">${level}</span>`;
const number = f => String(f.n).padStart(2,'0');
const portrait = f => `<img class="portrait" alt="" src="assets/wiki/${f.id}.png">`;
regions.forEach(r=>$('#region').add(new Option(r,r)));

// Coordinates relative to the unmodified Wiki image. Mark geographical
// landmarks and identifiable waters only, never a guessed casting tile.
const pins={
  '双子岛·岛边':[14,87.6], '溺亡海渊·海带洞窟入口':[30.3,14],
  '盐沫庄园·庄园水面':[10,67.5], '盐沫庄园·地下室':[34,84],
  '蛤咬湾·湾内':[16,85], '大石柱群·石柱附近':[58,82],
  '尖滩礁·西侧':[12,88], '尖滩礁·东侧':[88,88],
  '加莫加·岛周':[81,41], '加莫加·缺口左侧':[52,41],
  '溺亡海渊·深处':[52,92], '溺亡海渊·西部':[14,54],
  '沙噬虫道·竖井底部':[69,83], '阿特拉织巢·下层':[10,90],
  '髓骨洞窟·左侧':[46,94], '髓骨洞窟·右侧':[86,94],
  '远野·中段':[42,88], '火灵竹丛·与灰沼交界':[35,90],
  '壳木林·高处':[66,34], '圣堡·塔楼高处':[71,35],
  '罪石牢狱·牢内':[22,96], '雪灵山·低处':[36,78],
  '罪途·低处':[42,89], '腐汁泽·牢笼区':[71.25,55.2],
  '腐殖渠·高处':[21,61], '苍湖·常规池':[87,88]
};
const mapNotes={
  纺络湾:'纺络湾在大陆的位置。参加外海活动请找船虫。',
  孵育崖:'孵育崖为一次性活动。乘泅海号抵达后，在上层停船处旁抛竿。',
  夏克拉师父洞窟:'红圈为夏克拉任务位置，可据此寻找洞窟内外的水面。',
  翠庭:'失落翠庭的渔获可能无法拾取。请优先去忆廊或其他推荐点。'
};
function mapImage(area, places, big=false) {
  const map=AREA_MAPS[area];
  const markers=places.map((s,i)=>{
    const [x,y]=pins[s]||[];
    return x?`<span class="marker" title="${s}" style="left:${x}%;top:${y}%">${big?i+1:''}</span>`:'';
  }).join('');
  return `<span class="mapCanvas"><img src="assets/regions/${map.id}.png" alt="${area}地图" ${big?'':'loading="lazy"'}>${markers}</span>`;
}
function recommended(area){
  return FISH.filter(f=>regionOf(f.spots[0][0])===area);
}
function mapPreview(area,places){
  const src=AREA_MAPS[area];
  if(!src)return '';
  const type=src.file.includes('Mapshot')?'位置参考':src.file.includes('Map Clean')||src.file.includes('Map Marked')?'地区地图':'概览图';
  return `<button class="mapPreview" data-area="${area}" aria-label="放大${area}地图">
    ${mapImage(area,places)}<span class="expand">${icon('search')} ${type}</span></button>`;
}
const atlas=$('#atlas');
function openMap(area){
  const fish=recommended(area), places=[...new Set(fish.map(f=>f.spots[0][0]))];
  const marked=places.filter(s=>pins[s]);
  atlas.innerHTML=`<div class="mapTitle"><h2 id="atlasTitle">${area}</h2><button aria-label="关闭地图" id="closeMap">${icon('close')}</button></div>
    <div class="mapFull">${mapImage(area,marked,true)}</div>
    <div class="mapLegend">
      ${mapNotes[area]?`<p>${mapNotes[area]}</p>`:''}
      ${marked.length?'<p>金色编号标示推荐水域的大致位置。未核实坐标的钓点仅列出名称。</p>':''}
      ${places.map(s=>`<div><b>${pins[s]?marked.indexOf(s)+1:'·'}</b><strong>${s.split('·')[1]}</strong><span>${fish.filter(f=>f.spots[0][0]===s).map(f=>f.name).join('、')}</span></div>`).join('')}
    </div>`;
  atlas.showModal();
  atlas.scrollTop=0;
}
atlas.onclick=e=>{if(e.target===atlas||e.target.closest('#closeMap'))atlas.close();};
function renderGroups(){
  const groups=groupFish(results);
  $('#areaCount').textContent=`${groups.length} 组 · ${results.length} 种（跨区去重）`;
  $('#jump').innerHTML='<option value="">跳转地区</option>'+groups.map(([r])=>`<option value="${r}">${r}</option>`).join('');
  return groups.map(([area,fish])=>{
    const best=fish.filter(f=>f.spot===f.spots[0]);
    const places=[...new Set(best.map(f=>f.spot[0]))];
    const count=fish.filter(f=>catches[f.id]).length;
    return `<section class="area" id="area-${area}">
      <div class="areaHead">${icon('map')}<h2>${area}</h2><span>${fish.length} 种</span><small>已收集 ${count} / ${fish.length}</small></div>
      <div class="areaBody"><div class="areaFigure">${mapPreview(area,places)}${mapNotes[area]?`<p>${mapNotes[area]}</p>`:''}</div>
      <div class="localFish">${fish.map(f=>{
        const [s,p,b]=f.spot, state=catches[f.id];
        const primary=f.spot===f.spots[0];
        const condition=primary?({4:'小游戏',20:'击败生质迪娅后',28:'位置待确认'})[f.n]:'';
        return `<article class="${state?'caught':''}">
          <button data-fish="${f.id}" data-location="${s}" class="localRow" aria-label="${detailLabel(f,area+'的')}">
            ${portrait(f)}
            <span class="localName"><strong>${f.name}</strong> <small>#${number(f)}</small> ${quantity(f)}
            <span class="water">${primary?'<em>推荐</em>':''}${s.split('·')[1]||area} · ${p}%${f.local.length>1?`　+${f.local.length-1} 处`:''}${condition?`（${condition}）`:''}</span></span>
            ${bait(b)}
          </button>
          <button class="tick" data-toggle="${f.id}" aria-pressed="${!!state}" aria-label="${state?'取消收集':'标记收集'}${f.name}">${icon('check')}</button>
        </article>`;
      }).join('')}</div></div>
    </section>`;
  }).join('');
}
$('#jump').onchange=e=>{
  document.getElementById('area-'+e.target.value)?.scrollIntoView();
  e.target.value='';
};
$('#best').onchange=()=>render();

const key = 'silksong-fishing.v1';
const statusNames = {deposited:'已上交',held:'背包中',manual:'已收集'};
let catches = {}, undo = null, filter = 'all', view = 'grid', results = [];
function storageWarning() {
  $('#notice').textContent='无法访问本地存储，当前进度可能在关闭页面后丢失。';
}
try {
  const saved=JSON.parse(localStorage.getItem(key) || '{}');
  for (const {id} of FISH) {
    const entry=saved[id];
    const status=typeof entry==='string'?entry:entry?.status;
    if(typeof status!=='string' || !Object.hasOwn(statusNames,status)) continue;
    // Older totals included one copy for a deposit. Status-only records have no inventory data.
    if(status==='manual') catches[id]={status,bag:0};
    else if(typeof entry==='string' || entry.legacy) catches[id]={status,bag:0,legacy:true};
    else if(Number.isSafeInteger(entry.bag) && entry.bag>=0) catches[id]={status,bag:entry.bag};
    else if(Number.isSafeInteger(entry.amount) && entry.amount>0){
      catches[id]={status,bag:entry.amount-Number(status==='deposited')};
    }
  }
} catch { storageWarning(); }

function save(updated,allowUndo=false) {
  undo=allowUndo?catches:null;
  catches=updated;
  try {localStorage.setItem(key,JSON.stringify(catches));$('#notice').textContent='';}
  catch {storageWarning();}
  render();
}
function toggle(id) {
  const updated={...catches};
  if(updated[id]) delete updated[id];
  else updated[id]={status:'manual',bag:0};
  save(updated,true);
}
function counts(data) {
  const values=Object.values(data);
  return {
    all:values.length,
    deposited:values.filter(e=>e.status==='deposited').length,
    held:values.reduce((sum,e)=>sum+e.bag,0),
    manual:values.filter(e=>e.status==='manual').length
  };
}
const amountOf = f => catches[f.id]?.bag ?? 0;
function detailLabel(f,prefix='') {
  return `查看${prefix}${f.name}详情`+(amountOf(f)?`，背包数量 ${amountOf(f)} 只`:'');
}
function quantity(f) {
  const amount=amountOf(f);
  return amount ? `<span class="quantity" title="背包数量 ${amount} 只">×${amount}</span>` : '';
}
function catchSummary({bag,deposited}) {
  return [bag && `背包 ${bag} 只`,deposited && '已上交'].filter(Boolean).join(' · ');
}
let sortByAmount=false;
$('#sort').onclick=()=>{
  sortByAmount=!sortByAmount;
  $('#sort').setAttribute('aria-pressed',sortByAmount);
  render();
};
function render() {
  const {all,deposited,held,manual}=counts(catches);
  $('#total').textContent=all;
  $('#percent').textContent=Math.round(all/60*100)+'%';
  $('progress').value=all;
  $('#record').hidden=!all&&!undo;
  $('#record').innerHTML=`<span>已上交 ${deposited} 种</span><span>背包数量 ${held} 只</span><span>手动标记 ${manual} 种</span>
    ${undo?'<button id="undo">撤销上次更改</button>':''}
    ${Object.values(catches).some(e=>e.legacy)?'<span>旧版记录缺少背包数量，请重新导入存档。</span>':''}`;
  $('#tabs').innerHTML=[['all','全部',60],['missing','未收集',60-all],['caught','已收集',all]].map(([v,t,n])=>`<button data-filter="${v}" aria-pressed="${filter===v}">${t}<small>${n}</small></button>`).join('');
  const q=$('#q').value.trim().toLowerCase().replace(/^#/,'');
  const region=$('#region').value, lure=$('#lure').value, level=$('#difficulty').value;
  const grouped=view==='areas';
  $('#region').parentElement.hidden=grouped;
  $('#areaTools').hidden=!grouped;
  results=[];
  for(const f of FISH){
    if (filter==='missing'&&catches[f.id] || filter==='caught'&&!catches[f.id] || level&&level!==f.level) continue;
    const nameMatch=!q||f.name.includes(q)||f.en.toLowerCase().includes(q)||number(f).includes(q);
    const matches=f.spots.filter(([s,,b],i)=>(!grouped||!$('#best').checked||i===0) &&
      (grouped||!region||region===regionOf(s))&&(!lure||lure===b)&&(nameMatch||s.includes(q)));
    if(matches.length) results.push({...f,spot:matches[0],matches});
  }
  if(sortByAmount) results.sort((a,b)=>amountOf(b)-amountOf(a) || a.n-b.n);
  $('#summary').hidden=!(q||region||lure||level||!results.length);
  $('#summary').innerHTML=`找到 ${results.length} 种水生虫 <button id="clear">重置筛选</button>`;
  $('#catalog').className=view;
  $('#catalog').innerHTML=(grouped?renderGroups():results.map(f=>{
    const [place,pct,b]=f.spot, state=catches[f.id]?.status;
    const label=state?'取消收集':'标记收集';
    return `<article class="${state?'caught':''}">
      <button class="card" data-fish="${f.id}" aria-label="${detailLabel(f)}">
        <span class="num">#${number(f)}</span>
        ${view==='grid' && state && state!=='manual'?`<span class="source">${statusNames[state]}</span>`:''}
        <span class="art">${portrait(f)}</span>
        <span class="fishName"><strong class="${f.name.length>8?'long':''}">${f.name}</strong>${quantity(f)}</span>
        <span class="place">${icon('pin')}${view==='grid'?regionOf(place):place}</span>
        <span class="tags">${bait(b)}${difficulty(f.level)}</span>
        ${view==='list'?`<span class="rate">${pct}%</span><span>${statusNames[state]||'未收集'}</span>`:''}
      </button>
      <button class="tick" data-toggle="${f.id}" aria-pressed="${!!state}" title="${state?statusNames[state]+' · ':''}${label}" aria-label="${label}${f.name}">${icon('check')}</button>
    </article>`;
  }).join('')) || '<div class="empty">没有符合条件的水生虫，试试其他筛选条件。</div>';
}
function clearFilters(){
  filter='all';
  $('#best').checked=false;
  for(const field of document.querySelectorAll('.toolbar input,.toolbar select'))field.value='';
  render();
}
const dialog=$('dialog');
function show(title,body){
  $('#panel').innerHTML=`<h2 id="title">${title}</h2>${body}`;
  if(!dialog.open) dialog.showModal();
  dialog.scrollTop=0;
}
const hints={
  4:'救出船虫后，到纺络湾参加抓飞鳞小游戏，外海的概率仅适用于该活动。',
  14:'在岛中央下方的缺口左侧抛竿，别走到最右侧的外海。',
  20:'深处的 100% 仅在击败生质迪娅后生效。',
  21:'带普通饵即可，不需要先击败生质迪娅。',
  22:'带普通饵即可，不需要先击败生质迪娅。',
  28:'髓骨洞窟下层的精确位置待确认，建议去织巢一侧。',
  48:'进入雪灵山核心后，在最下方的水池抛竿。'
};
function detail(id,location){
  const f=FISH_BY_ID.get(id),state=catches[id]?.status, [first,next]=levels[f.level];
  const selected=f.spots.find(s=>s[0]===location)||results.find(entry=>entry.id===id)?.spot;
  const [bestPlace,probability]=f.spots[0], area=regionOf(bestPlace);
  const currentArea=selected&&regionOf(selected[0]);
  const spots=selected && selected!==f.spots[0] ? [selected,...f.spots.filter(s=>s!==selected)] : f.spots;
  show(`<span class="num">#${number(f)}</span> ${f.name}`,`
    <div class="profile">${portrait(f)}<div>${quantity(f)}${f.en}<p>${difficulty(f.level)} 首按 ${first} 秒内 · 后续间隔 ≤ ${next} 秒</p></div></div>
    ${selected&&selected!==f.spots[0]?`<div class="tip">当前钓点　${selected[0]} · ${selected[1]}% · ${lures[selected[2]]} ${AREA_MAPS[currentArea]?`<button data-area="${currentArea}">查看本区地图 ↗</button>`:''}</div>`:''}
    <div class="bestSpot"><div><em>推荐</em> <strong>${bestPlace}</strong> · ${probability}% · ${lures[f.spots[0][2]]}</div><a href="https://www.xiaoheihe.cn/app/bbs/link/014c72f4a048#:~:text=${encodeURIComponent(number(f)+'｜'+f.name)}" target="_blank" rel="noreferrer">查看原帖标注 ↗</a></div>
    ${mapPreview(area,[bestPlace])}
    ${pins[bestPlace]||mapNotes[area]?`<p class="muted">${pins[bestPlace]?'金色圆点为推荐水域示意。 ':''}${mapNotes[area]||''}</p>`:''}
    ${hints[f.n]?`<p class="tip">${hints[f.n]}</p>`:''}
    <h3>钓点与初始概率</h3>
    <div class="spots">${spots.map(spot=>{
      const [s,p,b]=spot;
      const tag=spot===f.spots[0]?'推荐':spot===selected?'当前筛选':'';
      return `<div><span>${s} <em>${tag}</em></span>${bait(b)}<b>${p}%</b></div>`;
    }).join('')}</div>
    ${f.poolNotes?`<h3>通用水池</h3><div class="spots">${f.poolNotes.map(([name,p,b])=>
      `<div><span>${name}</span>${bait(b)}<b>${p}%</b></div>`).join('')}</div>`:''}
    <p class="muted">同一水域连续垂钓时，概率会随上次渔获变化。</p>
    <div class="bottom"><button class="primary" data-toggle="${id}">${state?statusNames[state]+' · 取消收集':'标记为已收集'}</button></div>`);
}

const pathsHelp=`<p>退出游戏后，在以下目录的<u>数字文件夹</u>中找到 <b>user1.dat</b> 至 <b>user4.dat</b>，数字对应存档槽位。</p>
  <h3>Windows</h3><code>%USERPROFILE%\\AppData\\LocalLow\\Team Cherry\\Hollow Knight Silksong\\</code>
  <h3>macOS</h3><code>~/Library/Application Support/unity.Team-Cherry.Silksong/</code>
  <h3>Linux / Steam Deck</h3><code>~/.config/unity3d/Team Cherry/Hollow Knight Silksong/</code>`;
const rewards=[[12,'完成捕捞者仪式','获得忆境纪念盒和念珠'],[22,'熔岩饵','在长椅换饵后可到熔岩池垂钓'],[36,'卧房钥匙','打开庄园上层主卧，取走蓝血饵'],[60,'捕捞者忆痕','解锁「捕捞者」成就']];
const pages={
  rewards(){
    const {deposited}=counts(catches);
    show('收集奖励',`<p>向盐沫庄园的斯克拉奇上交不同种类的水生虫。背包和手动标记只计入图鉴收集进度。</p><h3>存档中已上交 ${deposited} / 60 种</h3>`+
      rewards.map(([n,title,note])=>`<div class="reward ${deposited>=n?'done':''}"><b>${n} 种</b><div><strong>${title}</strong><br>${note}</div>${deposited>=n?icon('check'):''}</div>`).join(''));
  },
  guide(){
    show('钓鱼指南',`<h3>取得投线器</h3><p>在劫掠者堡垒上层用简易钥匙开启通道，通过望远镜发现盐沫庄园。乘船抵达后从庄园右侧潜入下方，找到盐之仆从斯克拉奇，交谈领取投线器并接取「捕捞者仪式」。</p>
      <h3>前 12 种的参考路线</h3><p class="tip">盐沫庄园 → 纺络湾 → 蛤咬湾 → 尖滩礁 → 苍湖下方洞窟 → 盐沫庄园</p>
      <p>在长椅装备投线器与普通饵。抛竿后等到有大水花再按键收线。重复的种类不计入展示板进度。</p>
      <h3>收竿时限</h3>${Object.entries(levels).map(([d,[a,b]])=>`<p>${difficulty(d)}　首按 ≤ ${a} 秒　后续间隔 ≤ ${b} 秒</p>`).join('')}
      <h3>有用的装备</h3>
      <p><b>负重环带</b>：后续按键的间隔上限延长 50%。</p>
      <p><b>伏特丝</b>：捕捞<u>生质虫</u>或<u>贵妇纱虫</u>时，首次反应时间增加 50%。</p>
      <p><b>磁石骰</b>：给咬钩的「兴趣值」加 5 点，有机会缩短等待时间。</p>
      <h3>概率机制设计</h3><p>在同一水域连续抛竿时，刚钓起的那项恢复初始权重，其他项的权重变为当前值的 1.25 倍。图鉴列出的是初始概率。</p><button class="primary" data-open="rewards">查看收集奖励</button>`);
  },
  path(){show('存档位置',pathsHelp+'<button class="primary" data-open="upload">导入存档</button>');},
  upload(){
    show('导入存档',`<button class="dropzone" id="choose">${icon('upload')}<strong>点击选择或拖入存档</strong><small>支持 .dat、.txt和JSON文件</small></button>
      <p id="error" role="alert"></p><p> </p><details><summary>在哪里找到存档？</summary>${pathsHelp}</details>`);
  },
  share(){
    show('分享进度',`<div class="sharePanel">
      <div class="shareTools">
        <a class="primary" id="downloadPoster" hidden>${icon('download')}保存长图</a>
        <button id="sendPoster" hidden>${icon('share')}分享图片</button>
      </div>
      <p class="muted" role="status">正在生成 60 种水生虫的进度图…</p>
      <div class="posterPreview" tabindex="0" aria-label="进度长图预览" hidden></div>
    </div>`);
    renderShare($('#panel .sharePanel'),{...catches},dialog);
  },
  support(){
    show('请制作者喝杯咖啡',`<div class="support">
      <p>如果你觉得图鉴有帮助，欢迎赞赏作者。</p>
      <img src="assets/reward/reward-qr.jpg" width="1037" height="1037" alt="微信赞赏码">
      <p class="codeError" role="alert" hidden>赞赏码加载失败，请刷新页面或<a href="assets/reward/reward-qr.jpg" target="_blank" rel="noopener">打开原图</a>。</p>
      <p class="muted">赞赏完全自愿，用于支持本站维护。所有功能永久免费。</p>
    </div>`);
    const code=$('.support img');
    code.onerror=()=>{code.hidden=true;code.nextElementSibling.hidden=false;};
  },
  about(){
    show('关于本站',`<p>《空洞骑士：丝之歌》悲恸之海非官方图鉴，仅供玩家查漏补缺使用。进度只保存在当前浏览器，不影响本地存档。</p>
    <h3>资料与致谢</h3>
    <p>钓鱼参考点位及概率取自 <a href="https://www.xiaoheihe.cn/app/bbs/link/014c72f4a048" target="_blank" rel="noreferrer">emptySet 的小黑盒攻略</a>（来源Steam Build 27278562），版本变化可能影响实际结果。</p>
    <p>图片资源取自 <a href="https://hollowknight.wiki/w/Hollow_Knight_Wiki" target="_blank" rel="noreferrer">Hollow Knight Wiki</a>。游戏及相关素材版权归 Team Cherry 所有。</p>`);
  },
  reset(){show('清空进度？','<p>这将清空此浏览器的收集标记，不影响游戏存档。</p><button class="primary" id="confirmReset">确认清空</button>');}
};
let preview, request=0;
async function read(file){
  if(!file) return;
  const current=++request;
  pages.upload();
  $('#choose').disabled=true;
  try{
    if(file.size>32*1024*1024)throw Error('文件超过 32 MB，请检查是否为单个游戏存档。');
    const bytes=new Uint8Array(await file.arrayBuffer());
    if(current!==request||!dialog.open||!$('#choose'))return;
    const r=parseSaveBytes(bytes,file.name);
    preview=r.entries;
    const review=preview.filter(e=>!e.fishId);
    const fields=[r.slotLabel,r.version,r.playHours!==null?r.playHours.toFixed(1)+' 小时':'',r.completion!==null?'完成度 '+r.completion+'%':''].filter(Boolean);
    const row=e=>`<label class="mapping"><span>${escapeHTML(e.codename)}<br><small>${catchSummary(e)}</small></span><select aria-label="对应物种" data-index="${preview.indexOf(e)}"><option value="">忽略</option>${FISH.map(f=>`<option value="${f.id}" ${f.id===e.fishId?'selected':''}>${number(f)} ${f.name}</option>`).join('')}</select></label>`;
    show('存档预览',`<p>${fields.map(escapeHTML).join(' · ')}</p>
      <p>熔岩饵 ${r.hasLavaLure?'已获得':'未获得'}　蓝血饵 ${r.hasLifebloodLure?'已获得':'未获得'}</p>
      <p class="tip" id="count"></p>
      ${r.warnings.map(escapeHTML).join(' ')}
      ${review.length?'<h3>未识别的代号</h3><p>默认忽略，可手动指定对应物种。</p>'+review.map(row).join(''):''}
      <details><summary>查看已识别的对应关系（${preview.length-review.length}）</summary>${preview.filter(e=>e.fishId).map(row).join('')}</details>
      <p>背包数量只统计当前存档中随身携带的水生虫。确认导入会替换当前图鉴进度。</p>
      <div class="bottom"><button data-open="upload">重新选择</button><button class="primary" id="apply">确认导入</button></div>`);
    recount();
  }catch(error){
    pages.upload();
    $('#error').textContent=error.message||'读取文件失败，请重试。';
  }
}
function recount(){
  const out=mapCatches(preview), {all,deposited,held}=counts(out);
  $('#count').textContent=`已收集 ${all} 种，已上交 ${deposited} 种，背包数量 ${held} 只。新增 ${Object.keys(out).filter(k=>!catches[k]).length} 种，移除 ${Object.keys(catches).filter(k=>!out[k]).length} 种。`;
  $('#apply').disabled=!all;
}
dialog.addEventListener('close',()=>{
  // The previous dialog's close event may arrive after a new import starts.
  if(dialog.open)return;
  request++;
  preview=null;
  $('#panel').replaceChildren();
});
dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close();});
$('#panel').onchange=e=>{
  if(e.target.matches('[data-index]')){
    preview[e.target.dataset.index].fishId=e.target.value;
    recount();
  }
};
document.addEventListener('click',e=>{
  const btn=e.target.closest('button');
  if(!btn)return;
  const d=btn.dataset;
  if(d.open)pages[d.open]();
  if(d.area)openMap(d.area);
  if(d.fish)detail(d.fish,d.location);
  if(d.toggle){
    if(dialog.open)dialog.close();
    const group=btn.closest('.area')?.id;
    toggle(d.toggle);
    if(view==='areas'){
      document.getElementById(group)?.querySelector(`[data-toggle="${d.toggle}"]`)?.focus({preventScroll:true});
      return;
    }
    document.querySelector(`.tick[data-toggle="${d.toggle}"]`)?.focus({preventScroll:true});
  }
  if(d.filter){filter=d.filter;render();}
  if(d.view){
    view=d.view==='areas'&&view==='areas'?'grid':d.view;
    if(view==='areas')$('#region').value='';
    document.querySelectorAll('[data-view]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.view===view));
    render();
  }
  switch(btn.id){
    case 'close': dialog.close();break;
    case 'clear': clearFilters();break;
    case 'top': scrollTo(0,0);break;
    case 'choose': $('#file').click();break;
    case 'apply': save(mapCatches(preview),true);dialog.close();clearFilters();break;
    case 'undo': if(undo)save(undo);break;
    case 'reset': pages.reset();break;
    case 'confirmReset': save({},true);dialog.close();clearFilters();break;
  }
});
$('#file').onchange=e=>{read(e.target.files[0]);e.target.value='';};
let depth=0;
document.ondragenter=e=>{if(e.dataTransfer.types.includes('Files')){depth++;$('#drop').hidden=false;}};
document.ondragover=e=>e.preventDefault();
document.ondragleave=()=>{depth=Math.max(0,depth-1);if(!depth)$('#drop').hidden=true;};
document.ondrop=e=>{e.preventDefault();depth=0;$('#drop').hidden=true;read(e.dataTransfer.files[0]);};
$('.toolbar').oninput=render;
window.onscroll=()=>$('#top').hidden=scrollY<500;
render();


