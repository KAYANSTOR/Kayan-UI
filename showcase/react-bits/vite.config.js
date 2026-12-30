import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';
import safeParser from 'postcss-safe-parser';
const root=path.dirname(fileURLToPath(import.meta.url));
export default defineConfig({
  base:'/react-bits/',
  plugins:[
    {name:'kayan-isolated-assets',enforce:'pre',transform(code,id){
      if(id.startsWith(path.join(root,'src')) && /\.(jsx?|tsx?|css)$/.test(id)) return code.replace(/(\/assets\/(?:demo|3d|images|sounds|textures|video)\/)/g,'/react-bits$1');
      return null;
    }},
    react(),tailwindcss()
  ],
  resolve:{dedupe:['react','react-dom'],alias:{
    '@':path.join(root,'src'), '@utils':path.join(root,'src/utils'), '@content':path.join(root,'src/content'),
    '@tailwind':path.join(root,'src/tailwind'),'@ts-default':path.join(root,'src/ts-default'),
    '@ts-tailwind':path.join(root,'src/ts-tailwind'),'react-virtualized':'react-virtualized/dist/commonjs'
  }},
  css:{postcss:{parser:safeParser}},assetsInclude:['**/*.glb'],
  build:{outDir:'../web/dist/react-bits',emptyOutDir:true,chunkSizeWarningLimit:2000}
});
