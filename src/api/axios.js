import axios from "axios";

const defaultApiUrl = import.meta.env.PROD
  ? "https://uptown-backend-gp8k.onrender.com/api"
  : "http://localhost:5000/api";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || defaultApiUrl,
  headers: {
    "Content-Type": "application/json",
  },
});

export function getErrorMessage(error) {
  if (error.response && error.response.data && error.response.data.message) {
    return error.response.data.message;
  }
  if (error.message === "Network Error") {
    return "Cannot connect to backend server. Please check that the API server is running.";
  }
  return error.message || "Something went wrong";
}

export default api;
