// Importaciones
import { initRouter } from './router/router.js'

window.addEventListener("hashchange", initRouter);
window.addEventListener('DOMContentLoaded', initRouter);