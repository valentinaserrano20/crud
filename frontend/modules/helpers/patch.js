import { API_URL } from './constants.js';

// Función para actualizar solo el título de una tarea
export const patchTask = async (id, newTitle) => {
    try {
        // Usamos PATCH porque solo vamos a modificar una parte (el título)
        const response = await fetch(`${API_URL}/${id}`, {
            method: 'PATCH',
            body: JSON.stringify({ title: newTitle }),
            headers: { 'Content-type': 'application/json' }
        });
        
        if (!response.ok) throw new Error('No se pudo actualizar');
        
        // Devolvemos la tarea actualizada
        return await response.json();
    } catch (error) {
        console.error("Fallo al editar la tarea:", error);
        return null;
    }
};