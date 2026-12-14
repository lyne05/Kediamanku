import { defineConfig } from 'astro/config';
import {readFileSync} from 'node:fs';
let publicOrigin=process.env.PUBLIC_SITE_URL||'http://127.0.0.1:4340';
try{if(!process.env.PUBLIC_SITE_URL)publicOrigin=JSON.parse(readFileSync(new URL('./src/content/site.json',import.meta.url),'utf8')).origin;}catch{}

export default defineConfig({
  site: publicOrigin,
  output: 'static',
  compressHTML: true,
  devToolbar: { enabled: false },
  vite: {
    server: { watch: { ignored: ['**/tmp/**', '**/dist*/**'] } },
    optimizeDeps: {
      noDiscovery: true,
      exclude: ['aria-query', 'axobject-query']
    }
  }
});

