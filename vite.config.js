import {defineConfig} from 'vite'

export default defineConfig({
  build:{rolldownOptions:{input:['index.html','models/index.html','reference/index.html','reference/tools/transformations.html']}}
})
