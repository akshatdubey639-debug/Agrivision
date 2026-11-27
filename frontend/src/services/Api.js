import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:5000/api",
});

// Har API request ke saath saved token bhejo
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export default api;
