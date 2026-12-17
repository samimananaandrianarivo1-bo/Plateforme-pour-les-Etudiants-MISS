import api from "./api";

const memberService = {
  directory: () => api.get("/members/directory").then((r) => r.data),
  search: (keyword) => api.get("/members/search", { params: { keyword } }).then((r) => r.data),
  getById: (id) => api.get(`/members/${id}`).then((r) => r.data),
  getMyProfile: () => api.get("/members/me").then((r) => r.data),
  updateProfile: (id, payload) => api.put(`/members/${id}`, payload).then((r) => r.data),
  updateStatus: (id, status) => api.patch(`/members/${id}/status`, null, { params: { status } }),
};

export default memberService;
