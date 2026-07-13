import React from 'react';
import { mockRegistrations } from '../services/participantsApi';

export default function InscribedList({ eventId, eventTitle, onClose }) {
  // Filtrar las inscripciones en tiempo real para este evento
  const enrolled = mockRegistrations.filter(r => r.eventId === eventId);

  return (
    <div className="card border-info shadow mb-4">
      <div className="card-header bg-info text-white d-flex justify-content-between align-items-center">
        <h5 className="mb-0">👥 Inscritos en: {eventTitle}</h5>
        <button type="button" className="btn-close" onClick={onClose}></button>
      </div>
      <div className="card-body">
        {enrolled.length === 0 ? (
          <p className="text-muted my-2 text-center">No hay participantes inscritos todavía en este evento.</p>
        ) : (
          <div className="table-responsive">
            <table className="table table-hover align-middle m-0">
              <thead className="table-light">
                <tr>
                  <th>Nombre</th>
                  <th>Correo Institucional</th>
                  <th>Rol</th>
                </tr>
              </thead>
              <tbody>
                {enrolled.map(p => (
                  <tr key={p.id}>
                    <td className="fw-semibold">{p.name}</td>
                    <td>{p.email}</td>
                    <td>
                      <span className={`badge ${p.role === 'Docente' ? 'bg-secondary' : 'bg-dark'}`}>
                        {p.role}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}