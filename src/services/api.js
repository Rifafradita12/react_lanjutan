import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:5000/api", // ganti sesuai API-mu
  headers: {
    "Content-Type": "application/json",
  },
});

export default api;
