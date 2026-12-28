import {defineConfig} from 'vite'

export default defineConfig({
  build:{rolldownOptions:{input:['index.html','reference/index.html']}}
})
