import api from "./api";

const newsService = {
  getAll: (category) => api.get("/news", { params: category ? { category } : {} }).then((r) => r.data),
  search: (keyword) => api.get("/news/search", { params: { keyword } }).then((r) => r.data),
  getById: (id) => api.get(`/news/${id}`).then((r) => r.data),
  create: (payload) => api.post("/news", payload).then((r) => r.data),
  update: (id, payload) => api.put(`/news/${id}`, payload).then((r) => r.data),
  remove: (id) => api.delete(`/news/${id}`),
};

export default newsService;
