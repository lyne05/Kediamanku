import {readFile,readdir,mkdir,writeFile} from 'node:fs/promises';
import path from 'node:path';
import {parse} from 'parse5';
const root=path.resolve(process.argv[2]||'dist');
const files=[];
async function scan(dir){for(const entry of await readdir(dir,{withFileTypes:true})){const file=path.join(dir,entry.name);if(entry.isDirectory())await scan(file);else if(entry.name==='index.html')files.push(file);}}
await scan(root);
const report={pages:0,indexable:0,noindex:0,errors:[],warnings:[]};const titles=new Map(),descriptions=new Map();
const attrs=node=>Object.fromEntries((node.attrs||[]).map(a=>[a.name,a.value]));
for(const file of files){
 const route='/'+path.relative(root,path.dirname(file)).replaceAll('\\','/').replace(/^\.$/,'');
 const doc=parse(await readFile(file,'utf8'));const nodes=[];const walk=node=>{if(node.tagName)nodes.push(node);for(const child of node.childNodes||[])walk(child);};walk(doc);
 if(nodes.some(node=>node.tagName==='meta'&&attrs(node)['http-equiv']==='refresh'))continue;
 report.pages++;
 const select=(tag,key,value)=>nodes.filter(node=>node.tagName===tag&&(!key||attrs(node)[key]===value));
 const title=select('title');const description=select('meta','name','description');const canonicals=select('link','rel','canonical');
 const text=node=>(node?.childNodes||[]).map(child=>child.value||'').join('').trim();
 if(title.length!==1||!text(title[0]))report.errors.push({route,issue:'Judul kosong atau tidak tunggal'});
 if(description.length!==1||!attrs(description[0]).content?.trim())report.errors.push({route,issue:'Meta description kosong atau tidak tunggal'});
 if(canonicals.length!==1||!/^https?:\/\//.test(attrs(canonicals[0]).href))report.errors.push({route,issue:'Canonical tidak valid'});
 const h1=select('h1');if(h1.length!==1)report.errors.push({route,issue:`Jumlah H1: ${h1.length}`});
 if(!select('html').some(node=>attrs(node).lang?.startsWith('id')))report.errors.push({route,issue:'Bahasa HTML belum ditentukan'});
 for(const node of select('img'))if(!Object.hasOwn(attrs(node),'alt'))report.errors.push({route,issue:'Gambar tanpa atribut alt',src:attrs(node).src});
 for(const node of select('script','type','application/ld+json'))try{JSON.parse(text(node));}catch{report.errors.push({route,issue:'Schema JSON tidak valid'});}
 if(!select('script','type','application/ld+json').length)report.errors.push({route,issue:'Schema tidak tersedia'});
 const robots=select('meta','name','robots').map(node=>attrs(node).content).join(' ');report[/noindex/.test(robots)?'noindex':'indexable']++;
 for(const [value,map,label]of [[text(title[0]),titles,'Judul'],[description[0]&&attrs(description[0]).content,descriptions,'Deskripsi']]){
  if(value&&map.has(value))report.warnings.push({route,issue:`${label} sama dengan ${map.get(value)}`});else if(value)map.set(value,route);
 }
}
await mkdir('output',{recursive:true});await writeFile('output/seo-audit.json',JSON.stringify(report,null,2)+'\n');
console.log(JSON.stringify(report,null,2));if(report.errors.length)process.exitCode=1;
