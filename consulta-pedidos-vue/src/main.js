import { createApp } from 'vue'
import App from './App.vue'
import 'bootstrap/dist/css/bootstrap.min.css'
import '@fortawesome/fontawesome-free/css/all.css'
import './style.css'

// Importar Bootstrap JS correctamente
import * as bootstrap from 'bootstrap'

// Hacer Bootstrap disponible globalmente
window.bootstrap = bootstrap

createApp(App).mount('#app')
