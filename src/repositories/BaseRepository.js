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
  };
};