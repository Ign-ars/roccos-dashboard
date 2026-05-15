import axios from "axios";
import { io } from "socket.io-client";

const BASE_URL = "https://roccos-backend.onrender.com";

const api = axios.create({
  baseURL: BASE_URL,
});

// SOCKET.IO
export const socket = io(BASE_URL, {
  transports: ["websocket", "polling"],
});

// Token automático
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

export default api;