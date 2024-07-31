import axios from "axios";

const url = process.env.MART_SERVER_AUTH + "/credentials";
const urlLocal = "http://localhost:/credentials";

const authInstance = axios.create({
  baseURL: process.env.MART_SERVER_AUTH + "/credentials",
  withCredentials: true,
});

export default authInstance;
