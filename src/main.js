// Importaciones
import { initRouter } from './router/router.js'
import './style.css'

window.addEventListener("hashchange", initRouter);
window.addEventListener('DOMContentLoaded', initRouter);