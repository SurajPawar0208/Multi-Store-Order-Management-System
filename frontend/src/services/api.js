import axios from "axios";

const api = axios.create({
  baseURL: "https://multi-store-order-management-system-bxrg.onrender.com",
});

export default api;