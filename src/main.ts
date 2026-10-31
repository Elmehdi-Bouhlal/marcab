import { createApp } from 'vue'
import '@fontsource/instrument-serif/400.css'
import '@fontsource/inter/400.css'
import '@fontsource/inter/500.css'
import '@fontsource/inter/600.css'
import ui from '@nuxt/ui/vue-plugin'
import './style.css'
import App from './App.vue'
import router from './router'

createApp(App).use(router).use(ui).mount('#app')
