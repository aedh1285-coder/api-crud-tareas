# Proyecto: API CRUD de Tareas

Este proyecto es un **mini backend** para practicar la creación de APIs CRUD usando **Node.js y Express**.  
Se manejan las tareas con **listas en memoria (arrays)** y se pueden probar fácilmente con **Postman**.

---

## Funcionalidades principales

- **GET /tareas** → Listar todas las tareas  
- **POST /tareas** → Crear una nueva tarea  
- **PUT /tareas/:nombre** → Actualizar el estado de una tarea existente  
- **DELETE /tareas/:nombre** → Eliminar una tarea  

---

## Instalación y ejecución

1. Clona este repositorio:  

`git clone https://github.com/tu_usuario/logica-backend.git`

2. Ingresa a la carpeta del proyecto:

`cd logica-backend`

3. Instala las dependencias:

`npm install express`

4. Inicia el servidor:

`node revlist.js`

El servidor correrá por defecto en http://localhost:3000.

---

##  Cómo probar la API con Postman

1. Abre Postman y crea una nueva colección llamada **API de Tareas**.
2. Configura los siguientes requests:

**GET** → `http://localhost:3000/tareas`

**POST** → `http://localhost:3000/tareas`  
Body → raw → JSON:

`{`  
`  "nombre": "Nueva Tarea",`  
`  "estado": "pendiente"`  
`}`

**PUT** → `http://localhost:3000/tareas/Nueva%20Tarea`  
Body → raw → JSON:

`{`  
`  "estado": "completada"`  
`}`

**DELETE** → `http://localhost:3000/tareas/Nueva%20Tarea`

3. Haz clic en **Send** para ejecutar cada request y ver los resultados.

---

## Qué se aprende con este proyecto

- Crear un servidor local usando Express
- Implementar CRUD básico con arrays
- Exportar funciones para pruebas directas en Node.js
- Probar la API con Postman
- Manejar rutas GET, POST, PUT y DELETE

---

##  Tips y buenas prácticas

- Para nombres con espacios en la URL, reemplaza los espacios por %20 (URL encoding).
- Puedes usar .trim() en el backend para eliminar espacios extras y evitar errores.
- Guarda tus requests en colecciones de Postman para poder reutilizarlos o compartirlos.
- Haz commits claros y frecuentes para mantener tu historial de cambios organizado.

