const mongoose = require("mongoose");

const TaskSchema = new mongoose.Schema({
  titulo: { type: String, required: true },
  descripcion: String,
  prioridad: { type: String, enum: ["Baja", "Media", "Alta"] },
  estado: { type: String, enum: ["Pendiente", "En progreso", "Completada"] },
  usuarioAsignado: String
});

module.exports = mongoose.model("Task", TaskSchema);