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

        // Validación (la puedes dejar aquí o sacarla fuera)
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
            const userService = usersApiService('users');
            // 3. Usar await porque create es async
            const response = await userService.create(newUser);
            
            // 4. response ya es el objeto JSON, NO es un Response de fetch
            console.log(response);
            alert("Usuario creado correctamente");
            formulario.reset();
            
        } catch (error) {
            console.error("Error al crear:", error);
            console.log("Error al guardar el usuario");
        }
    });
};