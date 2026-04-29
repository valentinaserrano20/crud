# apis-json
# Respuestas al Taller CRUD

## Parte 1: Comprendiendo antes de programar

1. **¿Qué método HTTP usarían para:**
   - Crear una tarea: POST
   - Listar tareas: GET
   - Actualizar una tarea: PATCH
   - Eliminar una tarea: DELETE

2. **¿Qué información necesitarían enviar al servidor para actualizar o eliminar una tarea?**
   - El ID de la tarea y en el caso de actualizar, los nuevos datos

3. **¿En qué momento debe actualizarse el DOM?**
   -   Después de recibir una respuesta exitosa del servidor

## Parte 2: Implementación Guiada

2. **¿En qué momento se transforman los datos JSON en elementos HTML?**
   - En la función `renderList` de nuestro archivo `ui.js`. Después de recibir la respuesta de la API, la recorremos y usamos `document.createElement` para crear las etiquetas en pantalla.

3. **¿Qué ocurre primero: se actualiza el DOM o se envía la solicitud al servidor?**
   - Primero se envía la solicitud al servidor con `fetch`. El programa "espera" a que el servidor responda, y solo si es exitosa, se procede a actualizar el DOM.

4. **¿Por qué es importante el id en esta operación?**
   - Es el identificador único de la tarea. Sin él, el servidor no sabría qué tarea específica debe actualizar o borrar entre todas las que existen.

5. **¿Qué diferencia existe entre modificar un dato en el DOM y modificarlo en el servidor?**
   - Modificarlo en el DOM es un cambio visual temporal (se pierde si recargas la página). Modificarlo en el servidor es un cambio permanente (los datos se guardan en la base de datos).

## Parte 3: Identificación del Ciclo Completo

Esquema del ciclo:
- **Acción del usuario:** Hacer clic en "Guardar Tarea", "Eliminar" o "Editar".
- **Evento capturado en JavaScript:** JS escucha el evento 'submit' en el formulario o 'click' en los botones.
- **Solicitud HTTP enviada:** Se ejecuta `fetch` que viaja por la red con los datos.
- **Respuesta del servidor:** `json-server` recibe los datos, modifica `db.json` y responde con éxito.
- **Actualización del DOM:** El JS recibe la confirmación, actualiza la lista y vuelve a renderizar el HTML.

## Reflexión Final

- **¿Qué operación les resultó más sencilla?**
  - Listar tareas (GET) y Eliminar (DELETE), ya que requieren enviar menos información y el flujo es directo.
- **¿Cuál fue la más compleja y por qué?**
  - Actualizar (PATCH/PUT) y Crear (POST), porque exigen configurar opciones adicionales en el fetch (como armar un "body" con `JSON.stringify`), definir headers y capturar datos del usuario.
- **¿En qué parte del ciclo sintieron mayor dificultad: en la comunicación con la API o en la manipulación del DOM?**
  - En la comunicación con la API, manejar los posibles errores y enviar la estructura correcta
