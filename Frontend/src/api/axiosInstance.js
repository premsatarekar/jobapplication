import axios from 'axios';
import { useAdminStore } from '../store/useAdminStore';

const axiosInstance = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  timeout: 15000,
});

// Har request me admin key automatically
axiosInstance.interceptors.request.use((config) => {
  const key = useAdminStore.getState().adminKey;
  if (key) config.headers['x-admin-key'] = key;
  return config;
});

axiosInstance.interceptors.response.use(
  (res) => res,
  (error) => {
    const status = error.response?.status || 0;
    const data = error.response?.data;

    // responseType "blob" me error bhi Blob aata hai, JSON nahi.
    // Isliye data?.message nahi milega, status se message banate hain.
    const isBlob = data instanceof Blob;

    let message = isBlob ? null : data?.message;
    if (!message) {
      if (status === 401) message = 'Admin key galat hai';
      else if (status === 404) message = 'File nahi mili';
      else if (error.request && !error.response)
        message = 'Server se connect nahi ho pa raha. Internet check karo.';
      else message = 'Kuch galat ho gaya';
    }

    return Promise.reject({
      status,
      message,
      fieldErrors: isBlob ? [] : data?.errors || [],
    });
  }
);

export default axiosInstance;
