import {spawn} from 'node:child_process';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {astroCli} from './astro-cli.mjs';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const child=spawn(process.execPath,[astroCli,'build'],{
 cwd:root,stdio:'inherit',windowsHide:true,
 env:{...process.env,PUBLIC_SITE_URL:process.env.PUBLIC_SITE_URL||'https://kediamankuinterior.com',PUBLIC_INDEXING:process.env.PUBLIC_INDEXING||'true'}
});
child.on('error',error=>{console.error(error.message);process.exitCode=1;});
child.on('exit',code=>{process.exitCode=code??1;});
