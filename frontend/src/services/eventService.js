import api from "./api";

const eventService = {
  getAll: () => api.get("/events").then((r) => r.data),
  getUpcoming: () => api.get("/events/upcoming").then((r) => r.data),
  getPast: () => api.get("/events/past").then((r) => r.data),
  getById: (id) => api.get(`/events/${id}`).then((r) => r.data),
  create: (payload) => api.post("/events", payload).then((r) => r.data),
  update: (id, payload) => api.put(`/events/${id}`, payload).then((r) => r.data),
  remove: (id) => api.delete(`/events/${id}`),
  registerToEvent: (id) => api.post(`/events/${id}/register`),
};

export default eventService;
