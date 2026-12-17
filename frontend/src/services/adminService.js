import api from "./api";

const adminService = {
  getDashboardStats: () => api.get("/admin/dashboard").then((r) => r.data),
  getUsers: () => api.get("/admin/users").then((r) => r.data),
  updateUserRole: (id, role) => api.patch(`/admin/users/${id}/role`, null, { params: { role } }),
  toggleUser: (id) => api.patch(`/admin/users/${id}/toggle`),
  deleteUser: (id) => api.delete(`/admin/users/${id}`),
  getMessages: () => api.get("/admin/messages").then((r) => r.data),
  markMessageRead: (id) => api.patch(`/admin/messages/${id}/read`),
  deleteMessage: (id) => api.delete(`/admin/messages/${id}`),
};

export default adminService;
