import React from 'react';

export default function EventCard({ event, onDelete }) {
  // Comprobar si el evento ya se llenó
  const isFull = event.registered >= event.capacity;

  return (
    <div className="col-md-6 col-lg-4 mb-4">
      <div className="card h-100 shadow-sm border-0">
        <div className="card-body d-flex flex-column">
          <div className="d-flex justify-content-between align-items-start mb-2">
            <span className={`badge ${event.type === 'Conferencia' ? 'bg-primary' : 'bg-success'}`}>
              {event.type}
            </span>
            <span className="text-muted small">
              <i className="bi bi-calendar3"></i> {event.date}
            </span>
          </div>
          <h5 className="card-title fw-bold text-dark">{event.title}</h5>
          <p className="card-text text-secondary flex-grow-1">{event.description}</p>
          
          <div className="bg-light p-2 rounded mb-3 small">
            <div><strong>Ponente:</strong> {event.speaker}</div>
            <div><strong>Cupos:</strong> {event.registered} / {event.capacity}</div>
          </div>

          <div className="d-flex gap-2 mt-auto">
            <button className={`btn btn-sm w-100 ${isFull ? 'btn-secondary disabled' : 'btn-outline-primary'}`}>
              {isFull ? 'Agotado' : 'Inscribirse'}
            </button>
            <button 
              className="btn btn-sm btn-outline-danger" 
              onClick={() => onDelete(event.id)}
              title="Eliminar evento"
            >
              <i className="bi bi-trash"></i>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}