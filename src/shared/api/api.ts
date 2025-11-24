import axios from "axios";

const API_URL = "https://api.openweathermap.org";

const api = axios.create({
  baseURL: API_URL,
});

api.interceptors.request.use((config) => {
  config.params = {
    appid: process.env.API_KEY,
    ...config.params,
  };

  return config;
})

export default api;