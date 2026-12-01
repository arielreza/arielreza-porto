import { createApp } from 'vue'
import App from './App.vue'
import { vReveal } from './composables/useScrollReveal'
import './assets/main.css'

const app = createApp(App)
app.directive('reveal', vReveal)
app.mount('#app')
