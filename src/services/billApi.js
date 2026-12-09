import axios from 'axios';

const BILLS_API_URL = 'http://localhost:5000/api/bills';

export const getBills = async () => {
  const response = await axios.get(BILLS_API_URL);
  return Array.isArray(response.data?.data) ? response.data.data : [];
};

export const createBill = async (payload) => {
  const response = await axios.post(BILLS_API_URL, payload);
  return response.data?.data;
};
