import api from './api';

/**
 * Fetch the authenticated client's own cases.
 * The shared `api` instance automatically attaches the Bearer token.
 *
 * @returns {Promise<Array>} – array of case objects belonging to the logged-in client
 */
export const getMyCases = () =>
  api.get('/cases/my').then((res) => res.data);
