import { getTasks, postTask, deleteTask, patchTask } from '../modules/helpers/index.js';
import { renderList } from './ui.js';

// Atrapamos los elementos del DOM que vamos a usar
const form = document.querySelector('#todo-form');
const input = document.querySelector('#todo-input');

// Aquí guardamos nuestras tareas localmente para no estar pidiendo a la API a cada rato
let state = [];

// Esta función se encarga de pintar la pantalla de nuevo cada vez que hay un cambio
const updateUI = () => {
    renderList(state, handleDelete, handleUpdate);
};

// Arrancamos la aplicación trayendo los datos iniciales
const init = async () => {
    state = await getTasks(); // Traemos las tareas (max 5)
    updateUI(); // Las pintamos
};

// Validamos que el formulario exista para que no de error si cambian el HTML
if (form && input) {
    // Cuando el usuario le da "Guardar Tarea" (CREATE)
    form.addEventListener('submit', async (e) => {
        e.preventDefault(); // Evitamos que la página se recargue
        
        const title = input.value.trim();
        if (title !== '') {
            // Mandamos la tarea a la API
            const newTask = await postTask(title);
            
            if (newTask) {
                // Le ponemos un ID temporal por si la API fake da IDs repetidos
                newTask.id = Date.now().toString(); 
                
                // Agregamos la nueva tarea al principio de nuestra lista
                state.unshift(newTask);
                input.value = ''; // Limpiamos el input
                updateUI(); // Refrescamos la pantalla
            }
        }
    });
} else {
    console.warn("Cuidado: No se encontró el formulario '#todo-form' en el HTML. Revisa tu index.html.");
}

// Cuando el usuario le da "Eliminar" a una tarea
const handleDelete = async (id) => {
    // Le avisamos a la API que borre la tarea
    const isOk = await deleteTask(id);
    
    if (isOk) {
        // Si la API dijo que todo bien, la sacamos de nuestra lista local
        state = state.filter(task => task.id !== id);
        updateUI(); // Refrescamos la pantalla
    }
};

// Cuando el usuario le da "Editar" a una tarea
const handleUpdate = async (id, title) => {
    // Mandamos el nuevo título a la API
    const updated = await patchTask(id, title);
    
    if (updated) {
        // Actualizamos nuestra lista local con el nuevo dato
        state = state.map(task => task.id === id ? { ...task, title: updated.title } : task);
        updateUI(); // Refrescamos la pantalla
    }
};

// Llamamos a init para que empiece a correr todo
init();