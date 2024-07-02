import axios from "axios";

const authInstance = axios.create({
  baseURL: "http://localhost:4203/api/credentials",
  withCredentials: true,
});

export default authInstance;
