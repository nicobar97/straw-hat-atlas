import {defineConfig} from 'vite'

export default defineConfig({
  plugins:[{
    name:'preload-atlas',
    transformIndexHtml(_html,{path,bundle}){
      if(path!=='/index.html'||!bundle)return
      // Only the globe entry needs the renderer at startup. Resolve hashed
      // filenames at build time and leave the other sections lazy.
      const files=new Set<string>()
      function visit(file:string){
        const chunk=bundle?.[file]
        if(!chunk||chunk.type!=='chunk'||files.has(file))return
        files.add(file)
        chunk.imports.forEach(visit)
      }
      for(const chunk of Object.values(bundle)){
        if(chunk.type==='chunk'&&chunk.facadeModuleId?.endsWith('/src/main.ts'))visit(chunk.fileName)
      }
      return [...files].map(file=>({tag:'link',attrs:{rel:'modulepreload',href:'/'+file,crossorigin:true}}))
    }
  }],
  build:{rolldownOptions:{input:['index.html','models/index.html','reference/index.html','reference/tools/transformations.html']}}
})
