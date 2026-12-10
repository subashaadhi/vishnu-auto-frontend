import api from './api';

const BILLS_ENDPOINT = '/api/bills';

export const getBills = async () => {
  const response = await api.get(BILLS_ENDPOINT);
  return Array.isArray(response.data?.data) ? response.data.data : [];
};

export const createBill = async (payload) => {
  const response = await api.post(BILLS_ENDPOINT, payload);
  return response.data?.data;
};
