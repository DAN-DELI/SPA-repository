import { routes } from "./routes";

const currentRoute = (path) => {
  path = path.slice(1);
  let match;
  for (const route of routes) {
    if (route.path === path) {
      match = route
    }
  }
  return match;
}

const render = () => {
  const path = window.location.hash || "#";
  let ruta = currentRoute(path);
  const container = document.querySelector('#app');

  // Si no encuentra la ruta, mostrar 404
  if (!ruta) {
    container.innerHTML = '<h1>404 - Ruta no encontrada</h1>';
    return;
  }

  // 1. pintar
  container.innerHTML = ruta.view();
  
  // 2. inicializar (ya existe en el DOM)
  ruta.init();
}

export const initRouter = () => {
  render()
}