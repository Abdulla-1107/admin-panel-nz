import axios from "axios";

const api = axios.create({
  baseURL: "https://api.naqshizarr.uz",
});

export default api;
