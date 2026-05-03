import api from './api';

/**
 * Book a new appointment.
 * The shared `api` instance automatically attaches the Bearer token.
 *
 * @param {string} lawyer  – MongoDB ObjectId of the selected lawyer
 * @param {string} date    – ISO date string (e.g. "2024-10-24T09:30:00.000Z")
 * @returns {Promise<object>} – the created appointment from the backend
 */
export const createAppointment = (lawyer, date) =>
  api.post('/appointments', { lawyer, date }).then((res) => res.data);

/**
 * Fetch the authenticated client's own appointments.
 */
export const getMyAppointments = () =>
  api.get('/appointments/my').then((res) => res.data);
