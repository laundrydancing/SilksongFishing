// Local preview only. Do not serve the reference cache, saves or source tools.
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const mime = {
  html:'text/html', css:'text/css', js:'text/javascript',
  jpg:'image/jpeg', png:'image/png', webp:'image/webp'
};
const allowed = /^(?:index\.html|style\.css|(?:app|save|data|share)\.js|assets\/(?:[\w-]+\/)*[\w-]+\.(?:png|webp|jpg)|assets\/(?:aes|qrcode|share-icons)\.js)$/;
http.createServer((req,res)=>{
  const file=req.url.split('?')[0].slice(1)||'index.html';
  if(!allowed.test(file))return res.writeHead(404).end();
  fs.readFile(path.join(__dirname,file),(error,bytes)=>{
    if(error)return res.writeHead(404).end();
    res.writeHead(200,{'Content-Type':mime[path.extname(file).slice(1)],'Cache-Control':'no-cache'});
    res.end(bytes);
  });
}).listen(5173,'127.0.0.1',()=>console.log('http://127.0.0.1:5173/'));
