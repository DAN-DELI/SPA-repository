export const formulario = () => {
    return `
    <form id="form-principal" class="formulario-principal">
      <div class="form-grupo">
        <label for="nombre">Nombre:</label>
        <input type="text" id="nombre" name="nombre" placeholder="Ingresa tu nombre" required>
      </div>
      
      <div class="form-grupo">
        <label for="email">Correo electrónico:</label>
        <input type="email" id="email" name="email" placeholder="ejemplo@correo.com" required>
      </div>
      
      <button type="submit" class="btn-enviar">Enviar</button>
    </form>
  `;
};