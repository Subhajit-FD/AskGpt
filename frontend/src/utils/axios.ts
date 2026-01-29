import axios from "axios";

const instance = axios.create({
  baseURL: 'https://askgpt-x01i.onrender.com/api/',
  withCredentials: true,
});

export default instance;