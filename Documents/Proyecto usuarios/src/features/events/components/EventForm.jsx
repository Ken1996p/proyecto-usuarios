import React, { useState } from 'react';

export default function EventForm({ onEventCreated, onClose }) {
  const [formData, setFormData] = useState({
    title: '',
    type: 'Conferencia',
    date: '',
    speaker: '',
    capacity: '',
    description: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Validaciones básicas
    if (!formData.title || !formData.date || !formData.speaker || !formData.capacity) {
      alert("Por favor, rellene todos los campos obligatorios.");
      return;
    }

    // Convertir capacidad a número
    const newEvent = {
      ...formData,
      capacity: parseInt(formData.capacity, 10)
    };

    onEventCreated(newEvent);
  };

  return (
    <div className="card shadow-sm border-0 p-4 mb-4 bg-light">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h4 className="fw-bold text-primary m-0">Registrar Nuevo Evento Académico</h4>
        <button type="button" className="btn-close" onClick={onClose}></button>
      </div>
      
      <form onSubmit={handleSubmit}>
        <div className="row">
          <div className="col-md-6 mb-3">
            <label className="form-label fw-semibold">Título del Evento *</label>
            <input 
              type="text" 
              className="form-control" 
              name="title" 
              value={formData.title} 
              onChange={handleChange} 
              required 
            />
          </div>
          
          <div className="col-md-6 mb-3">
            <label className="form-label fw-semibold">Tipo de Evento *</label>
            <select className="form-select" name="type" value={formData.type} onChange={handleChange}>
              <option value="Conferencia">Conferencia</option>
              <option value="Talleres">Taller</option>
              <option value="Seminario">Seminario</option>
            </select>
          </div>
        </div>

        <div className="row">
          <div className="col-md-4 mb-3">
            <label className="form-label fw-semibold">Fecha *</label>
            <input 
              type="date" 
              className="form-control" 
              name="date" 
              value={formData.date} 
              onChange={handleChange} 
              required 
            />
          </div>
          
          <div className="col-md-4 mb-3">
            <label className="form-label fw-semibold">Expositor / Ponente *</label>
            <input 
              type="text" 
              className="form-control" 
              name="speaker" 
              value={formData.speaker} 
              onChange={handleChange} 
              required 
            />
          </div>

          <div className="col-md-4 mb-3">
            <label className="form-label fw-semibold">Capacidad Máxima *</label>
            <input 
              type="number" 
              className="form-control" 
              name="capacity" 
              value={formData.capacity} 
              onChange={handleChange} 
              min="1"
              required 
            />
          </div>
        </div>

        <div className="mb-3">
          <label className="form-label fw-semibold">Descripción</label>
          <textarea 
            className="form-control" 
            name="description" 
            rows="3" 
            value={formData.description} 
            onChange={handleChange}
          ></textarea>
        </div>

        <div className="d-flex justify-content-end gap-2">
          <button type="button" className="btn btn-secondary" onClick={onClose}>Cancelar</button>
          <button type="submit" className="btn btn-success">Guardar Evento</button>
        </div>
      </form>
    </div>
  );
}