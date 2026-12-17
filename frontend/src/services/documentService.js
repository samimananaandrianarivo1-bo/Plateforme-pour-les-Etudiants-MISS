import api from "./api";

const documentService = {
  getAll: (category) => api.get("/documents", { params: category ? { category } : {} }).then((r) => r.data),
  create: (payload) => api.post("/documents", payload).then((r) => r.data),
  remove: (id) => api.delete(`/documents/${id}`),
};

export default documentService;
