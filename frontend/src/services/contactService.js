import api from "./api";

const contactService = {
  submit: (payload) => api.post("/contact", payload).then((r) => r.data),
};

export default contactService;
