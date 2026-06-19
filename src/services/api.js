import axios from "axios";
const api = axios.create({
  baseURL: "https://moviebackend-j1r7.onrender.com"
});

export default api; 