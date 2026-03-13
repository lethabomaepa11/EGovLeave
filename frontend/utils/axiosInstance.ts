import axios from "axios";
import Cookies from "js-cookie";

const BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:21021";
const TOKEN_KEY = "govleave_token";

export const getAxiosInstance = () => {
  const instance = axios.create({
    baseURL: BASE_URL,
    headers: { "Content-Type": "application/json" },
  });

  instance.interceptors.request.use((config) => {
    const token = Cookies.get(TOKEN_KEY);
    if (token) config.headers.Authorization = `Bearer ${token}`;
    return config;
  });

  instance.interceptors.response.use(
    (response) => response,
    (error) => {
      if (error.response?.status === 401) {
        Cookies.remove(TOKEN_KEY);
        window.location.href = "/login";
      }
      return Promise.reject(error);
    }
  );

  return instance;
};

export const setAuthToken = (token: string) => {
  Cookies.set(TOKEN_KEY, token, {
    expires: 1,
    secure: true,
    sameSite: "strict",
  });
};

export const removeAuthToken = () => Cookies.remove(TOKEN_KEY);
export const getAuthToken = () => Cookies.get(TOKEN_KEY);
