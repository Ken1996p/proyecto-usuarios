import axios from 'axios';
import { mockEvents } from './mockEvents';

// Instancia base (servirá cuando conectes el backend real)
const api = axios.create({
  baseURL: 'https://api.universidad.edu/v1' 
});

export const eventsApi = {
  // Obtener todos los eventos
  getAll: async () => {
    // Simulamos un retraso de red de 500ms para probar las cargas
    await new Promise(resolve => setTimeout(resolve, 500));
    return { data: [...mockEvents] };
  },

  // Registrar un nuevo evento
  create: async (newEvent) => {
    await new Promise(resolve => setTimeout(resolve, 400));
    const eventWithId = { ...newEvent, id: Date.now().toString(), registered: 0 };
    mockEvents.push(eventWithId);
    return { data: eventWithId };
  },

  // Eliminar un evento por ID
  delete: async (id) => {
    await new Promise(resolve => setTimeout(resolve, 300));
    const index = mockEvents.findIndex(e => e.id === id);
    if (index !== -1) mockEvents.splice(index, 1);
    return { data: { success: true } };
  }
};