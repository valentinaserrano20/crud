import { API_URL } from './constants.js';

// Función para traer las tareas desde la API
export const getTasks = async () => {
    try {
        // Pedimos los datos al servidor
        const response = await fetch(API_URL);
        
        // Si el servidor falla, tiramos un error
        if (!response.ok) throw new Error('Falló al traer los datos');
        
        // Convertimos la respuesta a formato JSON
        const data = await response.json();
        
        // Vemos en consola lo que llegó (como nos pidió el profe)
        console.log("Tareas cargadas de la API:", data);
        
        // Cortamos el arreglo para mostrar solo 5 tareas
        return Array.isArray(data) ? data.slice(0, 5) : [];
    } catch (error) {
        console.error("Hubo un problema con el GET:", error);
        return []; // Retornamos un arreglo vacío para no romper la app
    }
};