import axios from "axios";

const url = process.env.MART_SERVER_AUTH + "/credentials";
const urlLocal = "http://localhost:4203/api";

const authInstance = axios.create({
  baseURL: (process.env.MART_SERVER_AUTH ?? urlLocal) + "/credentials",
  withCredentials: true,
});

export default authInstance;
