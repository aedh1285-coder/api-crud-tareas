const express = require("express");
const app = express();
const port = 3000;

// Middleware para recibir JSON
app.use(express.json());

// Ruta de prueba
app.get("/", (req, res) => {
    res.send("¡API funcionando correctamente!");
});

// Iniciar servidor
app.listen(port, () => {
    console.log(`Servidor escuchando en http://localhost:${port}`);
});

// Array de tareas en memoria
let tareas = [
    { nombre: "Estudiar JavaScript", estado: "pendiente" },
    { nombre: "Hacer ejercicio", estado: "completada" },
    { nombre: "Aprender Node.js", estado: "enProceso" }
];

app.get("/tareas", (req, res) => {
    res.json(tareas); // Devuelve el array completo como JSON
});

app.post("/tareas", (req, res) => {
    const { nombre, estado } = req.body; // Lee los datos enviados en JSON
    tareas.push({ nombre, estado: estado || "pendiente" });
    res.json({ mensaje: `Tarea "${nombre}" agregada`, tareas });
});

app.put("/tareas/:nombre", (req, res) => {
    const nombreTarea = req.params.nombre;
    const { nuevoEstado } = req.body;

    const tarea = tareas.find(t => t.nombre === nombreTarea);
    if (tarea) {
        tarea.estado = nuevoEstado;
        res.json({ mensaje: `Tarea "${nombreTarea}" actualizada`, tarea });
    } else {
        res.status(404).json({ mensaje: `Tarea "${nombreTarea}" no encontrada` });
    }
});

app.delete("/tareas/:nombre", (req, res) => {
    const nombreTarea = req.params.nombre;
    const index = tareas.findIndex(t => t.nombre === nombreTarea);

    if (index !== -1) {
        tareas.splice(index, 1);
        res.json({ mensaje: `Tarea "${nombreTarea}" eliminada`, tareas });
    } else {
        res.status(404).json({ mensaje: `Tarea "${nombreTarea}" no encontrada` });
    }
});
