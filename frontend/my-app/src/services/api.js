import axios from "axios";

const API = axios.create({
  baseURL: "https://campus-marketplace-ri6f.onrender.com/api",
});

export default API;
