# API CRUD de Tareas - Aprendizaje

Este proyecto es un **mini backend** para practicar la creación de APIs CRUD usando **Node.js y Express**.  
Los datos se manejan con **listas (arrays) en memoria**, y puedes probarlo fácilmente con **Postman**.

---

## Funcionalidades

- **GET /tareas** → Mostrar todas las tareas  
- **POST /tareas** → Crear una tarea  
- **PUT /tareas/:nombre** → Actualizar el estado de una tarea  
- **DELETE /tareas/:nombre** → Eliminar una tarea  

---

##  Cómo probar con Postman

1. Abre Postman y crea una **colección** llamada `API de Tareas`.  
2. Agrega requests para cada ruta (GET, POST, PUT, DELETE).  
3. Para POST/PUT, en **Body → raw → JSON** coloca los datos:  
```json
{ "nombre": "Hacer proyecto backend", "estado": "enProceso" }

## Requisitos

-Node.js instalado
- Paquetes: express (npm install express)
- Iniciar el servidor:

**node server.js**