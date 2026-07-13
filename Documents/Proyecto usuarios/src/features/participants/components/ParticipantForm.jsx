import React, { useState } from 'react';

export default function ParticipantForm({ eventTitle, onSubmit, onClose }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    role: 'Estudiante'
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email) {
      alert("Por favor completa todos los campos.");
      return;
    }
    onSubmit(formData);
  };

  return (
    <div className="card border-primary shadow mb-4">
      <div className="card-header bg-primary text-white d-flex justify-content-between align-items-center">
        <h5 className="mb-0">Inscripción al Evento: {eventTitle}</h5>
        <button type="button" className="btn-close btn-close-white" onClick={onClose}></button>
      </div>
      <div className="card-body">
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label fw-bold">Nombre Completo</label>
            <input 
              type="text" 
              className="form-control" 
              name="name" 
              value={formData.name} 
              onChange={handleChange} 
              required 
            />
          </div>
          <div className="mb-3">
            <label className="form-label fw-bold">Correo Institucional</label>
            <input 
              type="email" 
              className="form-control" 
              name="email" 
              value={formData.email} 
              onChange={handleChange} 
              placeholder="ejemplo@universidad.edu"
              required 
            />
          </div>
          <div className="mb-3">
            <label className="form-label fw-bold">Rol Universitario</label>
            <select className="form-select" name="role" value={formData.role} onChange={handleChange}>
              <option value="Estudiante">Estudiante</option>
              <option value="Docente">Docente</option>
            </select>
          </div>
          <div className="d-flex justify-content-end gap-2">
            <button type="button" className="btn btn-secondary" onClick={onClose}>Cancelar</button>
            <button type="submit" className="btn btn-primary">Confirmar Inscripción</button>
          </div>
        </form>
      </div>
    </div>
  );
}