import api from "./api";

export const obtenerTrabajos = async () => {
  const response = await api.get("/api/trabajos");
  return response.data;
};

export const obtenerTrabajoPorId = async (id) => {
  const response = await api.get(`/api/trabajos/${id}`);
  return response.data;
};

export const obtenerFotosTrabajo = async (id) => {
  const response = await api.get(`/api/trabajos/${id}/fotos`);
  return response.data;
};

export const crearTrabajo = async (payload) => {
  const response = await api.post("/api/trabajos", payload);
  return response.data;
};

export const actualizarTrabajo = async (id, payload) => {
  const response = await api.put(`/api/trabajos/${id}`, payload);
  return response.data;
};

export const actualizarEstadoInforme = async (id, payload) => {
  const response = await api.put(`/api/trabajos/${id}/estado-informe`, payload);
  return response.data;
};