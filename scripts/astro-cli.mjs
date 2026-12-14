import {readFileSync} from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

// Follow the installed package's supported CLI instead of a version-specific filename.
const directory=fileURLToPath(new URL('../node_modules/astro/',import.meta.url));
const {bin}=JSON.parse(readFileSync(path.join(directory,'package.json'),'utf8'));
export const astroCli=path.resolve(directory,typeof bin==='string'?bin:bin.astro);
