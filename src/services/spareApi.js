import api from './api';

const SPARES_ENDPOINT = '/api/spares';

export const getSpares = async () => {
  const response = await api.get(SPARES_ENDPOINT);
  return Array.isArray(response.data?.data) ? response.data.data : [];
};

export const createSpare = async (payload) => {
  const response = await api.post(SPARES_ENDPOINT, payload);
  return response.data?.data;
};

export const updateSpare = async (id, payload) => {
  const response = await api.put(`${SPARES_ENDPOINT}/${id}`, payload);
  return response.data?.data;
};

export const deleteSpare = async (id) => {
  const response = await api.delete(`${SPARES_ENDPOINT}/${id}`);
  return response.data;
};

