import { API_URL } from './constants.js';

// Función para borrar una tarea por su ID
export const deleteTask = async (id) => {
    try {
        // Le pegamos al endpoint con el id específico y el método DELETE
        const response = await fetch(`${API_URL}/${id}`, { 
            method: 'DELETE' 
        });
        
        if (!response.ok) throw new Error('No se pudo borrar');
        
        return true; // Retornamos true si salió bien
    } catch (error) {
        console.error("Fallo al eliminar:", error);
        return false;
    }
};