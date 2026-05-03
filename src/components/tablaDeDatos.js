export const tablaUsuarios = () => {
  return `
    <table border="1" id="tabla-datos">
      <thead>
        <tr>
          <th>#</th>
          <th>Nombre</th>
          <th>Correo</th>
          <th>Acciones</th>
        </tr>
      </thead>
      <tbody id="tbody-usuarios">
        <tr>
          <td colspan="4">Cargando...</td>
        </tr>
      </tbody>
    </table>
  `;
};