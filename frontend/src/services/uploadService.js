import api from "./api";

const uploadService = {
  upload: async (file) => {
    const formData = new FormData();
    formData.append("file", file);
    const { data } = await api.post("/upload", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
    return data.url; // relative path e.g. /uploads/xxxx.jpg
  },
};

export default uploadService;
