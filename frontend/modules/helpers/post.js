import { API_URL } from './constants.js';

// Función para crear una nueva tarea en el servidor
export const postTask = async (title) => {
    try {
        // Preparamos la petición POST con los datos de la nueva tarea
        const response = await fetch(API_URL, {
            method: 'POST',
            body: JSON.stringify({ title: title, completed: false }),
            headers: { 'Content-type': 'application/json; charset=UTF-8' },
        });
        
        if (!response.ok) throw new Error('No se pudo guardar la tarea');
        
        // Devolvemos la tarea ya creada con su ID nuevo
        return await response.json();
    } catch (error) {
        console.error("Error al hacer el POST:", error);
        return null;
    }
};