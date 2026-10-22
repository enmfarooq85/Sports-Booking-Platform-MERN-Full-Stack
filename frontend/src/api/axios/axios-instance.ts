// Libraries Imports
import axios from "axios";

const axiosInstance = axios.create({
  baseURL: `${import.meta.env?.VITE_API_BASE_URI || "http://localhost:4000"}`,
  timeout: 10000,
  withCredentials: true,
});

export default axiosInstance;
