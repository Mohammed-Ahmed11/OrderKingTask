import axios from "axios";
import * as SecureStore from "expo-secure-store";

const API_BASE = "http://192.168.1.10:4000"; // replace with your backend IP

const api = axios.create({
    baseURL: API_BASE,
    timeout: 10000,
});

api.interceptors.request.use(async (config) => {
    const token = await SecureStore.getItemAsync("token");
    if (token) config.headers.Authorization = `Bearer ${token}`;
    return config;
});

export default api;
