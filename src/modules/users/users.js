export const tablaUsuarios = () => {
  return `
    <table border="1" id="tabla-datos">
      <thead>
        <tr>
          <th>ID</th>
          <th>Nombre</th>
          <th>Correo</th>
          <th>Acciones</th>
        </tr>
      </thead>
      <tbody id="tbody-usuarios">
        <!-- El controller inyecta las filas aquí -->
      </tbody>
    </table>
  `;
};