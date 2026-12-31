import { createApp, vaporInteropPlugin } from 'vue'
import App from './App.vue'
import '../../share/styles/theme-customizer.css'
import './style.css'

createApp(App).use(vaporInteropPlugin).mount('#app')
