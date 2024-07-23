import axios from "axios";

const authInstance = axios.create({
  baseURL: process.env.MART_SERVER_AUTH + "/credentials",
  withCredentials: true,
});

export default authInstance;
