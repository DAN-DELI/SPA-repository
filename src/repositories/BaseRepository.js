const API_URL = 'http://localhost:3000'; // tu json-server

/**
 * Factory que crea un cliente API para un recurso específico
 * @param {string} resource - El endpoint: 'users', 'datos', 'posts'...
 */
export const usersApiService = (resource) => {
  return {
    /**
     * Crea un nuevo registro
     * @param {object} data - Los datos a enviar
     */
    create: async (data) => {
      const response = await fetch(`${API_URL}/${resource}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        throw new Error(`Error al crear ${resource}: ${response.status}`);
      }

      return response.json();
    },

    /**
     * Obtiene todos los registros
     */
    getAll: async () => {
      const response = await fetch(`${API_URL}/${resource}`);

      if (!response.ok) {
        throw new Error(`Error al obtener ${resource}: ${response.status}`);
      }

      return response.json();
    },

    /**
     * Obtiene un registro por ID
     * @param {string|number} id
     */
    getById: async (id) => {
      const response = await fetch(`${API_URL}/${resource}/${id}`);

      if (!response.ok) {
        throw new Error(`Error al obtener ${resource}/${id}: ${response.status}`);
      }

      return response.json();
    },

    /**
    * Actualiza un registro por ID
    * @param {string|number} id
    * @param {object} data - Los nuevos datos
    */
    update: async (id, data) => {
      const response = await fetch(`${API_URL}/${resource}/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        throw new Error(`Error al actualizar ${resource}/${id}: ${response.status}`);
      }

      return response.json();
    },

    /**
     * Elimina un registro por ID
     * @param {string|number} id
     */
    delete: async (id) => {
      const response = await fetch(`${API_URL}/${resource}/${id}`, {
        method: 'DELETE',
      });

      if (!response.ok) {
        throw new Error(`Error al eliminar ${resource}/${id}: ${response.status}`);
      }

      // json-server devuelve {} en DELETE, otros APIs pueden devolver 204 sin body
      return response.status !== 204 ? response.json() : undefined;
    }
  };
};