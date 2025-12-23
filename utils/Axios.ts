import { BASE_URL } from "@/constants";
import { PUBLIC_ROUTES } from "@/constants/navigation";
import { User } from "@/types/user";
import axios from "axios";
import { router } from "expo-router";
import { storage } from "./mmkv";

const Axios = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});
Axios.interceptors.request.use((config) => {
  const token = storage.getString("authToken");
  const user = JSON.parse(storage.getString("user") || "{}") as User;

  if (token && !config.headers.Authorization) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  if (!config.headers["Accept-Language"]) {
    config.headers["Accept-Language"] =
      user?.language_id || process.env.EXPO_PUBLIC_DEFAULT_LANGUAGE || "en-GB";
  }

  return config;
});

Axios.interceptors.response.use(
  (response) => response,
  async (error) => {
    if (error.response?.status === 401) {
      router.replace(PUBLIC_ROUTES.LOGIN);
      storage.remove("user");
    }
    return Promise.reject(error);
  }
);

export default Axios;
