// Seleccionamos la lista donde vamos a meter los items
const list = document.querySelector('#todo-list');

// Esta función arma todo el HTML de las tareas
export const renderList = (data, onDelete, onUpdate) => {
    if (!list) return; // Si no hay lista en el HTML, no hacemos nada
    
    // Vaciamos la lista para volver a dibujarla limpia
    list.innerHTML = ''; 

    // Recorremos cada tarea que nos llegó
    data.forEach(item => {
        // Creamos el cuadrito de la tarea (el <li>)
        const li = document.createElement('li');
        // Le aplicamos la clase de diseño para que parezca una tarjeta
        li.classList.add('message-card');

        // Un contenedor interno para organizar el texto y los botones
        const headerDiv = document.createElement('div');
        headerDiv.classList.add('message-card__header');
        headerDiv.style.marginBottom = '0'; // Ajuste menor para que no quede muy separado

        // Metemos el texto de la tarea
        const text = document.createElement('span');
        text.classList.add('message-card__username');
        text.textContent = item.title;

        // Armamos un div para poner los botoncitos al lado
        const actions = document.createElement('div');
        actions.style.display = 'flex';
        actions.style.gap = '8px';

        // Botón para editar
        const btnEdit = document.createElement('button');
        btnEdit.textContent = 'Editar';
        btnEdit.className = 'btn btn--primary'; // Le damos estilo azul del diseño
        btnEdit.style.padding = '6px 12px'; // Lo hacemos más pequeño
        btnEdit.style.fontSize = '12px';
        btnEdit.addEventListener('click', () => {
            // Le pedimos al usuario el nuevo nombre
            const nuevo = prompt("¿Cuál es el nuevo nombre?", item.title);
            if (nuevo) onUpdate(item.id, nuevo); // Llamamos la función que actualiza
        });

        // Botón para borrar
        const btnDelete = document.createElement('button');
        btnDelete.textContent = 'Eliminar';
        btnDelete.className = 'btn'; // Estilo base de botón
        btnDelete.style.padding = '6px 12px';
        btnDelete.style.fontSize = '12px';
        btnDelete.style.backgroundColor = 'var(--color-error)'; // Rojo del CSS
        btnDelete.style.color = 'white';
        btnDelete.addEventListener('click', () => {
            onDelete(item.id); // Llamamos la función que borra
        });

        // Vamos metiendo las cosas una dentro de otra como legos
        actions.appendChild(btnEdit);
        actions.appendChild(btnDelete);
        
        headerDiv.appendChild(text);
        headerDiv.appendChild(actions);
        
        li.appendChild(headerDiv);
        
        // Por último, metemos la tarjeta entera en la lista principal
        list.appendChild(li);
    });
};