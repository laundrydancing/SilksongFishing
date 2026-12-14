"use strict";

// Only the public page is encoded. Never include a local path, query or fragment.
function posterSite(configured, current) {
  try {
    const url = new URL(configured.trim() || current);
    const host = url.hostname.replace(/\.$/, '');
    if (!/^https?:$/.test(url.protocol) || !host.includes('.') ||
        /(?:^|\.)(?:localhost|local|internal|lan)$/.test(host) ||
        /^(?:127|10|0|169\.254|192\.168|172\.(?:1[6-9]|2\d|3[01]))\./.test(host) ||
        url.username || url.password) return '';
    return url.origin + url.pathname.replace(/\/index\.html?$/i, '/');
  } catch { return ''; }
}

async function posterImages(fish) {
  // file: images taint a canvas in Chromium. Load the same PNG bytes as
  // data URLs only for local files; the web version uses the browser cache.
  if (location.protocol === 'file:' && !window.shareIcons) {
    await new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = 'assets/share-icons.js';
      script.onload = resolve;
      script.onerror = reject;
      document.head.append(script);
    });
  }
  return Promise.all(fish.map(async f => {
    const img = new Image();
    img.src = window.shareIcons?.[f.id] || 'assets/wiki/' + f.id + '.png';
    await img.decode();
    return img;
  }));
}

function drawPoster(fish, images, progress, site, date) {
  const canvas = document.createElement('canvas');
  const width = canvas.width = 1080;
  const start = 313, step = 236, footer = start + Math.ceil(fish.length / 4) * step;
  const height = canvas.height = footer + 264;
  const ctx = canvas.getContext('2d', {alpha:false});
  const total = fish.filter(f => progress[f.id]).length;
  const pct = Math.round(total * 100 / fish.length);
  const white = '#f3fcff', mint = '#84f3dc', dim = '#94b5c6';
  const font = '"Microsoft YaHei","PingFang SC","Noto Sans CJK SC",sans-serif';
  const text = (value,x,y,size,color,weight=500,align='left',family=font) => {
    ctx.font = weight+' '+size+'px '+family;
    ctx.textAlign = align;
    ctx.textBaseline = 'middle';
    ctx.fillStyle = color;
    ctx.fillText(value,x,y);
  };
  const box = (x,y,w,h,r,color) => {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.roundRect(x,y,w,h,r);
    ctx.fill();
  };
  const water = ctx.createLinearGradient(0,0,0,height);
  water.addColorStop(0,'#164b62');
  water.addColorStop(0.18,'#102e45');
  water.addColorStop(0.7,'#0d2339');
  water.addColorStop(1,'#103a4d');
  ctx.fillStyle = water;
  ctx.fillRect(0,0,width,height);
  // Drifting bubbles in the header.
  for (let i=0;i<55;i++) {
    const x = (i*317+490)%1080, y = (i*i*73+19)%290;
    ctx.beginPath();
    ctx.arc(x,y,1+i%4,0,Math.PI*2);
    ctx.fillStyle = '#bbf8ff29';
    ctx.fill();
  }

  text('悲恸之海   /   SEA OF SORROW',46,54,26,mint,600);
  text('丝之歌钓鱼图鉴',42,130,62,white,700);
  text('已收集  '+total+' / '+fish.length+' 种',46,218,34,white,600);
  text('还差 '+(fish.length-total)+' 种',368,218,28,'#c2e1eb');
  text(pct+'%',1034,218,42,mint,700,'right');
  box(46,257,988,13,7,'#ffffff2b');
  if (total) box(46,257,988*total/fish.length,13,7,mint);

  fish.forEach((f,i)=>{
    const x = 42 + (i%4)*252, y = start + Math.floor(i/4)*step;
    const caught = !!progress[f.id], img = images[i];
    box(x,y,240,224,19,caught?'#397683':'#ffffff0c');
    box(x+2,y+2,236,220,17,caught?'#215367':'#19364b');
    ctx.save();
    ctx.beginPath();
    ctx.roundRect(x+2,y+2,236,220,17);
    ctx.clip();
    ctx.fillStyle = caught?'#ffffff12':'#0b253932';
    ctx.fillRect(x,y+154,240,70);
    if(!caught) ctx.globalAlpha = 0.32;
    const scale = Math.min(162/img.naturalWidth,130/img.naturalHeight);
    const w = img.naturalWidth*scale, h = img.naturalHeight*scale;
    ctx.drawImage(img,x+120-w/2,y+81-h/2,w,h);
    ctx.restore();
    text(String(f.n).padStart(2,'0'),x+14,y+24,21,caught?'#b6dedf':'#7394a8',600);
    if(caught) {
      box(x+195,y+11,33,33,17,mint);
      ctx.beginPath();
      ctx.moveTo(x+204,y+27);
      ctx.lineTo(x+210,y+33);
      ctx.lineTo(x+220,y+22);
      ctx.strokeStyle='#104557';
      ctx.lineCap='round';
      ctx.lineWidth=4;
      ctx.stroke();
    }
    const color = caught ? white : dim;
    if (f.name.length>8) {
      const mid = Math.ceil(f.name.length/2);
      text(f.name.slice(0,mid),x+120,y+173,26,color,600,'center');
      text(f.name.slice(mid),x+120,y+203,26,color,600,'center');
    } else {
      text(f.name,x+120,y+188,f.name.length>7?26:29,color,600,'center');
    }
  });

  const deposited = fish.filter(f=>progress[f.id]==='deposited').length;
  const held = fish.filter(f=>progress[f.id]==='held').length;
  text('已上交 '+deposited+'    背包中 '+held+'    手动标记 '+(total-deposited-held),46,footer+69,31,white,600);
  text(date+'  ·  悲恸之海钓鱼记录',46,footer+128,27,'#b4d7e3');
  text(site?'扫码打开丝之歌钓鱼图鉴  →':'丝之歌钓鱼图鉴  ·  非官方玩家工具',46,footer+194,28,mint,600);
  if(site) {
    const qr = qrcode(0,'M');
    qr.addData(site);
    qr.make();
    const n = qr.getModuleCount(), size = 220;
    const unit = Math.floor(size/(n+8)), pad = Math.floor((size-unit*n)/2);
    if(unit < 2) throw new Error('网址过长，请缩短分享地址。');
    const left=width-42-size, top=footer+16;
    box(left,top,size,size,15,'#fff');
    ctx.fillStyle = '#071b29';
    for(let row=0;row<n;row++) for(let col=0;col<n;col++) {
      if(qr.isDark(row,col)) ctx.fillRect(left+pad+col*unit,top+pad+row*unit,unit,unit);
    }
  }
  return new Promise((resolve,reject)=>canvas.toBlob(
    blob=>blob?resolve(blob):reject(new Error('无法导出长图')), 'image/png'));
}

async function renderShare(panel, progress, dialog) {
  const site = posterSite(document.querySelector('meta[name="share-site"]').content,location.href);
  const area = panel.querySelector('.posterPreview');
  const message = panel.querySelector('[role="status"]');
  const download = panel.querySelector('#downloadPoster');
  const send = panel.querySelector('#sendPoster');
  const date = new Date().toLocaleDateString('sv-SE');
  try {
    const images = await posterImages(FISH);
    if(!panel.isConnected) return;
    const blob = await drawPoster(FISH,images,progress,site,date);
    if(!panel.isConnected || !dialog.open) return;
    const url = URL.createObjectURL(blob);
    dialog.addEventListener('close',()=>URL.revokeObjectURL(url),{once:true});
    const poster = new Image();
    poster.src = url;
    poster.alt = '丝之歌钓鱼进度，已收集 '+counts(progress).all+' / '+FISH.length+' 种';
    area.append(poster);
    area.hidden = false;
    download.href = url;
    download.download = '丝之歌钓鱼进度-'+date+'.png';
    download.hidden = false;
    message.textContent = '可长按图片保存。'+(site ? '扫码仅打开图鉴网站，不包含存档。' : '当前为本地预览，发布到公开网址后将自动附上网站二维码。');
    if (navigator.share && navigator.canShare && window.File) {
      const files = [new File([blob],download.download,{type:blob.type})];
      if (!navigator.canShare({files})) return;
      send.hidden = false;
      send.onclick = async ()=>{
        try { await navigator.share({files}); }
        catch (error) {
          if (error.name!=='AbortError') message.textContent = '无法调用系统分享，请先保存长图。';
        }
      };
    }
  } catch (error) {
    console.error(error);
    message.textContent = '长图生成失败，请检查图鉴图片是否完整，刷新页面后重试。';
  }
}
