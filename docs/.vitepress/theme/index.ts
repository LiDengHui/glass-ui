import DefaultTheme from 'vitepress/theme'
import { vaporInteropPlugin } from 'vue'
import ComponentGallery from './components/ComponentGallery.vue'
import ComponentPreview from './components/ComponentPreview.vue'
import './custom.css'

export default {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    app.use(vaporInteropPlugin)
    app.component('ComponentPreview', ComponentPreview)
    app.component('ComponentGallery', ComponentGallery)
  },
}
