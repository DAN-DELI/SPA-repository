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
            <td>${u.name}</td>
            <td>${u.email}</td>
            <td>
                <button class="btn-editar" data-id="${u.id}">Editar</button>
                <button class="btn-borrar" data-id="${u.id}">Borrar</button>
            </td>
        </tr>
    `).join('');

    // EVENTO DE EDITAR O ELIMINAR
    tbodyUsuarios.addEventListener("click", () => {

        // Definir click
        const click = tbodyUsuarios.closest('.btn-editar')

        console.log(click)
        console.log("Esa monda edito")
        // TEMINARRRRRRRRRRRRRRRRRR

    })
};
