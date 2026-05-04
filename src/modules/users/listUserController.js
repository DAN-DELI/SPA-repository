import { usersApiService } from "../../repositories";

// Obtener usuarios
export const obtenerUsuarios = async () => {
    const usersService = usersApiService('users');
    return await usersService.getAll();
};


// Controlador principal
export const listarUsuarios = async () => {
    const tbodyUsuarios = document.querySelector("#tbody-usuarios");

    const losUsuarios = await obtenerUsuarios();

    // Generar filas y asignarlas al tbody
    tbodyUsuarios.innerHTML = losUsuarios.map((u, index) => `
        <tr data-id="${u.id}">
            <td>${index + 1}</td>
<td>${u.id}</td>
            <td>${u.name}</td>
            <td>${u.email}</td>
            <td>
                <button class="btn-editar" data-id="${u.id}">Editar</button>
                <button class="btn-borrar" data-id="${u.id}">Borrar</button>
            </td>
        </tr>
    `).join('');

    // EVENTO DE EDITAR O ELIMINAR
    tbodyUsuarios.addEventListener("click", (e) => {

        // closest busca el botón más cercano hacia ARRIBA desde donde se hizo click
        const btnEditar = e.target.closest('.btn-editar');
        const btnBorrar = e.target.closest('.btn-borrar');

        if (btnEditar) {
            const id = btnEditar.dataset.id;
            console.log("Editar usuario ID:", id);
        }

        if (btnBorrar) {
            const id = btnBorrar.dataset.id;
            if (confirm(`¿Estas seguro de eliminar el usuario con ID ${id}`)) {
                alert("Se ha eliminado al usuario")
            }

        }
    });
};
