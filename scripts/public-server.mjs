import http from 'node:http';
import {readFile,stat} from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const types={'.html':'text/html; charset=utf-8','.css':'text/css','.js':'text/javascript','.json':'application/json','.svg':'image/svg+xml','.jpg':'image/jpeg','.jpeg':'image/jpeg','.png':'image/png','.webp':'image/webp','.woff':'font/woff','.woff2':'font/woff2','.mp4':'video/mp4','.xml':'application/xml','.txt':'text/plain'};

export function createPublicServer({project=path.resolve(fileURLToPath(new URL('../',import.meta.url)))}={}){
 const server=http.createServer(async(req,res)=>{
  res.setHeader('X-Content-Type-Options','nosniff');
  res.setHeader('Referrer-Policy','strict-origin-when-cross-origin');
  res.setHeader('Strict-Transport-Security','max-age=31536000');
  res.setHeader('Content-Security-Policy','upgrade-insecure-requests');
  try{
   if(!['GET','HEAD'].includes(req.method)){res.writeHead(405);res.end();return;}
   const url=new URL(req.url,'http://localhost');
   if(url.pathname==='/healthz'){
    res.writeHead(200,{'Content-Type':'application/json','Cache-Control':'no-store'});res.end(req.method==='HEAD'?undefined:JSON.stringify({ok:true}));return;
   }
   if(['/redirects.json','/redirects.nginx.conf','/_redirects'].includes(url.pathname)){res.writeHead(404);res.end();return;}
   const root=path.resolve(project,'dist');
   const redirects=JSON.parse(await readFile(path.join(root,'redirects.json'),'utf8').catch(()=>'{}'));
   const target=redirects[url.pathname]||redirects[url.pathname.replace(/\/?$/,'/')];
   if(target){res.writeHead(301,{Location:target+url.search});res.end();return;}
   let file=path.resolve(root,'.'+decodeURIComponent(url.pathname));
   if(file!==root&&!file.startsWith(root+path.sep)){res.writeHead(403);res.end();return;}
   let info=await stat(file).catch(()=>null);
   // Keep old hashed assets reachable while a browser finishes using preceding HTML.
   if(!info&&url.pathname.startsWith('/_astro/')){
    for(const directory of [path.join(project,'dist')]){
     const candidate=path.resolve(directory,'.'+decodeURIComponent(url.pathname));
     if(!candidate.startsWith(path.resolve(directory)+path.sep))continue;
     const previous=await stat(candidate).catch(()=>null);if(previous?.isFile()){file=candidate;info=previous;break;}
    }
   }
   if(!info)throw Error('Not found');if(info.isDirectory())file=path.join(file,'index.html');
   const body=await readFile(file);res.writeHead(200,{'Content-Type':types[path.extname(file)]||'application/octet-stream','X-Content-Type-Options':'nosniff','Cache-Control':url.pathname.startsWith('/_astro/')?'public, max-age=31536000, immutable':'no-cache','X-Kediamanku-Runtime':'static-site'});res.end(req.method==='HEAD'?undefined:body);
  }catch{res.writeHead(404,{'Content-Type':'text/plain; charset=utf-8'});res.end('Halaman tidak ditemukan.');}
 });
 return {server};
}
