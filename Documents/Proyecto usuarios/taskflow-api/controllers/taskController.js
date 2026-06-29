const Task = require("../models/Task");

// Crear tarea
exports.crearTask = async (req, res) => {
  const tarea = await Task.create(req.body);
  res.status(201).json(tarea);
};

// Obtener tareas (con filtros)
exports.obtenerTasks = async (req, res) => {
  const filtro = {};

  if (req.query.usuarioAsignado)
    filtro.usuarioAsignado = req.query.usuarioAsignado;

  if (req.query.estado)
    filtro.estado = req.query.estado;

  if (req.query.prioridad)
    filtro.prioridad = req.query.prioridad;

  const tareas = await Task.find(filtro);
  res.json(tareas);
};

// Actualizar tarea
exports.actualizarTask = async (req, res) => {
  const tarea = await Task.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );
  res.json(tarea);
};

// Eliminar tarea
exports.eliminarTask = async (req, res) => {
  await Task.findByIdAndDelete(req.params.id);
  res.json({ mensaje: "Tarea eliminada" });
};