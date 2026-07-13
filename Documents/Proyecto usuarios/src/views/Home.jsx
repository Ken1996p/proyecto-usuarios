import React from 'react';
import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div className="container mt-5 text-center">
      <div className="p-5 mb-4 bg-light rounded-3 shadow-sm">
        <h1 className="display-5 fw-bold text-primary">Gestión de Eventos Universitarios</h1>
        <p className="col-md-8 fs-4 mx-auto text-muted">
          Plataforma web para la inscripción y seguimiento de conferencias, talleres y seminarios académicos.
        </p>
        <Link to="/eventos" className="btn btn-primary btn-lg">Ver Eventos</Link>
      </div>
    </div>
  );
}