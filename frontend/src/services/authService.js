import api from "./api";

const authService = {
  login: async (email, password) => {
    const { data } = await api.post("/auth/login", { email, password });
    localStorage.setItem("aemiss_token", data.token);
    localStorage.setItem("aemiss_user", JSON.stringify(data));
    return data;
  },
  register: async (payload) => {
    const { data } = await api.post("/auth/register", payload);
    return data;
  },
  forgotPassword: async (email) => {
    const { data } = await api.post("/auth/forgot-password", { email });
    return data;
  },
  resetPassword: async (token, newPassword) => {
    const { data } = await api.post("/auth/reset-password", { token, newPassword });
    return data;
  },
  logout: () => {
    localStorage.removeItem("aemiss_token");
    localStorage.removeItem("aemiss_user");
  },
  getCurrentUser: () => {
    const raw = localStorage.getItem("aemiss_user");
    return raw ? JSON.parse(raw) : null;
  },
};

export default authService;
