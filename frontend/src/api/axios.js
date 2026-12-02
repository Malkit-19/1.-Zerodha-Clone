
import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:3002/api",
  withCredentials: true,
});

export default API;

// baseURL: Connects your React application to your Express backend.
// withCredentials: true: Allows the browser to send and receive authentication cookies.
// axios.create(): Creates a reusable Axios instance for API requests.