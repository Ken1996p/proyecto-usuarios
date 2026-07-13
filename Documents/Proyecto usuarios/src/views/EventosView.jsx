import React, { useState, useEffect } from 'react';
import { eventsApi } from '../features/events/services/eventsApi';
import { participantsApi, mockRegistrations } from '../features/participants/services/participantsApi';
import EventCard from '../features/events/components/EventCard';
import EventForm from '../features/events/components/EventForm';
import ParticipantForm from '../features/participants/components/ParticipantForm';
import InscribedList from '../features/participants/components/InscribedList';

export default function EventosView() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showEventForm, setShowEventForm] = useState(false);
  
  // Estado para la barra de búsqueda
  const [searchTerm, setSearchTerm] = useState('');
  
  // Estados para las interacciones de participantes
  const [registrations, setRegistrations] = useState(mockRegistrations);
  const [selectedEventForm, setSelectedEventForm] = useState(null);
  const [selectedEventList, setSelectedEventList] = useState(null);

  const loadEvents = async () => {
    try {
      setLoading(true);
      const response = await eventsApi.getAll();
      
      const eventsWithRealCounts = response.data.map(event => {
        const count = registrations.filter(r => r.eventId === event.id).length;
        return { ...event, registered: count };
      });

      setEvents(eventsWithRealCounts);
    } catch (error) {
      console.error("Error al cargar los eventos:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateEvent = async (newEventData) => {
    await eventsApi.create(newEventData);
    setShowEventForm(false);
    loadEvents();
  };

  const handleInscribeParticipant = async (participantData) => {
    if (selectedEventForm) {
      const response = await participantsApi.registerToEvent(selectedEventForm.id, participantData);
      setRegistrations(prev => [...prev, response.data]);
      alert(`¡Inscripción exitosa de ${participantData.name}!`);
      setSelectedEventForm(null);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("¿Seguro que deseas eliminar este evento académico?")) {
      await eventsApi.delete(id);
      loadEvents();
    }
  };

  useEffect(() => {
    loadEvents();
  }, [registrations]);

  // Lógica de filtrado en tiempo real (BÚSQUEDA)
  const filteredEvents = events.filter(event => 
    event.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    event.speaker.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) {
    return (
      <div className="container mt-5 text-center">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Cargando...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="container mt-5">
      <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-3 mb-4">
        <h2 className="fw-bold text-dark m-0">Panel de Eventos Académicos</h2>
        
        {/* Barra de Búsqueda Integrada */}
        <div className="d-flex gap-2 flex-grow-1 max-width-md mx-md-4">
          <input 
            type="text" 
            className="form-control" 
            placeholder="🔍 Buscar evento por título o ponente..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        {!showEventForm && !selectedEventForm && !selectedEventList && (
          <button className="btn btn-primary text-nowrap" onClick={() => setShowEventForm(true)}>
            <i className="bi bi-plus-circle me-2"></i>Nuevo Evento
          </button>
        )}
      </div>

      {/* Formularios y Listas Dinámicas */}
      {showEventForm && (
        <EventForm onEventCreated={handleCreateEvent} onClose={() => setShowEventForm(false)} />
      )}

      {selectedEventForm && (
        <ParticipantForm 
          eventTitle={selectedEventForm.title} 
          onSubmit={handleInscribeParticipant} 
          onClose={() => setSelectedEventForm(null)} 
        />
      )}

      {selectedEventList && (
        <InscribedList 
          eventId={selectedEventList.id} 
          eventTitle={selectedEventList.title} 
          onClose={() => setSelectedEventList(null)} 
        />
      )}
      
      {/* Listado de Tarjetas */}
      <div className="row">
        {filteredEvents.length === 0 ? (
          <div className="col-12 text-center mt-5">
            <p className="text-muted fs-5">No se encontraron eventos coincidentes.</p>
          </div>
        ) : (
          filteredEvents.map(event => (
            <div key={event.id} className="col-md-6 col-lg-4 mb-4">
              <EventCard event={event} onDelete={handleDelete} />
              
              <div className="d-flex gap-2 mt-2">
                <button 
                  className="btn btn-primary btn-sm flex-grow-1"
                  disabled={event.registered >= event.capacity}
                  onClick={() => {
                    setSelectedEventList(null);
                    setSelectedEventForm(event);
                  }}
                >
                  {event.registered >= event.capacity ? 'Cupos Agotados' : 'Inscribirse'}
                </button>
                
                <button 
                  className="btn btn-outline-info btn-sm flex-grow-1"
                  onClick={() => {
                    setSelectedEventForm(null);
                    setSelectedEventList(event);
                  }}
                >
                  <i className="bi bi-people me-1"></i> Ver Inscritos
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}