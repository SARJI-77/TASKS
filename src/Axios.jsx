import axios from "Axios";

const API = axios.create({
  baseURL: "http://localhost:2001",
});

export default API;