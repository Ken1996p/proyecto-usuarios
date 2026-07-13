// Lista en memoria para almacenar las inscripciones
// Cada inscripción tendrá: { id, eventId, name, email, role }
export let mockRegistrations = [
  { id: "101", eventId: "1", name: "Juan Pérez", email: "juan.perez@universidad.edu", role: "Estudiante" },
  { id: "102", eventId: "1", name: "Dra. Maria Gomez", email: "maria.gomez@universidad.edu", role: "Docente" }
];

export const participantsApi = {
  // Obtener inscritos de un evento específico
  getByEventId: async (eventId) => {
    await new Promise(resolve => setTimeout(resolve, 300));
    const filtered = mockRegistrations.filter(r => r.eventId === eventId);
    return { data: filtered };
  },

  // Inscribir a un participante en un evento
  registerToEvent: async (eventId, participantData) => {
    await new Promise(resolve => setTimeout(resolve, 400));
    
    const newRegistration = {
      id: Date.now().toString(),
      eventId: eventId,
      ...participantData
    };
    
    mockRegistrations.push(newRegistration);
    return { data: newRegistration };
  }
};