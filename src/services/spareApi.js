import axios from 'axios';

const SPARES_API_URL = 'http://localhost:5000/api/spares';

export const getSpares = async () => {
  const response = await axios.get(SPARES_API_URL);
  return Array.isArray(response.data?.data) ? response.data.data : [];
};

export const createSpare = async (payload) => {
  const response = await axios.post(SPARES_API_URL, payload);
  return response.data?.data;
};

export const updateSpare = async (id, payload) => {
  const response = await axios.put(`${SPARES_API_URL}/${id}`, payload);
  return response.data?.data;
};

export const deleteSpare = async (id) => {
  const response = await axios.delete(`${SPARES_API_URL}/${id}`);
  return response.data;
};

