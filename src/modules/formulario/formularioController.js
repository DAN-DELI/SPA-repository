// CONTROLADOR BASE DEL FORMULARIO

import { usersApiService } from "../../repositories/index.js";

export const formularioController = () => {
    const formulario = document.querySelector("#form-principal");

    if (!formulario) {
        console.error("No se encontró #form-principal");
        return;
    }

    formulario.addEventListener("submit", async (e) => {
        e.preventDefault();

        // Validación
        const validarFormulario = (nombre, email) => {
            const validacion = {
                ok: true,
                errors: []
            };

            if (nombre === "") {
                validacion.ok = false;
                validacion.errors.push("El nombre no puede estar vacío");
            }

            if (email === "") {
                validacion.ok = false;
                validacion.errors.push("El correo no puede estar vacío");
            }

            return validacion;
        };

        const nombre = formulario.nombre.value.trim();
        const email = formulario.email.value.trim();

        const validado = validarFormulario(nombre, email);

        if (!validado.ok) {
            alert(validado.errors.join("\n"));
            return;
        }

        // 2. Crear el objeto
        const newUser = {
            name: nombre,
            email: email
        };

        try {
            // 3. definir servicio y crear usuario
            const userService = usersApiService('users');
            const response = await userService.create(newUser);

            alert("Usuario creado correctamente");
            formulario.reset();

        } catch (error) {
            console.error("Error al crear:", error);
            console.log("Error al guardar el usuario");
        }
    });
};