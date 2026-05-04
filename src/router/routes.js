// import { primeraControlador } from '../primeraControlador';
// import { segundaControlador } from '../segundaControlador';

import { formulario, formularioController } from '../modules/formulario/index.js'; // importaciones de vista
import { tablaUsuarios, listarUsuarios } from '../modules/users/index.js'

export const routes = [
  {
    path: "#",

  },
  {
    path: "formulario",
    view: formulario, // renderizar formulario
    init: formularioController // Logica de vista
  },
  {
    path: "listar-usuarios",
    view: tablaUsuarios, // Renderizar vista de usuario
    init: listarUsuarios // Controlador de vista
  }
];