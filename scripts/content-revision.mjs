import {readFile,writeFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import path from 'node:path';
export async function contentRevision(project){
 const hash=createHash('sha256');
 for(const file of ['journal.json','site.json'])hash.update(file+'\0').update(await readFile(path.join(project,'src/content',file)));
 return hash.digest('hex');
}
export async function writeContentRevision(project,output){
 const revision=await contentRevision(project);await writeFile(path.join(output,'runtime-content.json'),JSON.stringify({revision}));return revision;
}
