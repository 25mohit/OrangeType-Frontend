import { showNotification } from "@/slices/notificationSlice";
// import { store } from "@/store/store";
import axios from "axios";
import type { AppStore } from "@/store/store";
import { decryptData } from "./encryption.server";

// ✅ We'll call these dynamically later, no direct store import
let appStore: AppStore | null = null;
let isHandlingUnauthorized = false;

export const setAxiosStore = (storeInstance: AppStore) => {
  appStore = storeInstance;
};

const requireStore = () => {
  if (!appStore) {
    throw new Error("Axios store not initialized");
  }
  return appStore;
};

const axiosInstance = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL, // ✅ set base URL
  headers: {
    "Content-Type": "application/json",
  },
  withCredentials: true,
});

// 🔹 Request interceptor
axiosInstance.interceptors.request.use(
  async (config) => {
    if (typeof window !== "undefined") {
      // const { default: Cookies } = await import("js-cookie");
      // const token = Cookies.get("authToken");
      const token = localStorage.getItem("a") // ✅ SOURCE OF TRUTH
      const dec = token && decryptData(JSON.parse(token))
      console.log('tokentoken-97', typeof token, token, dec);

      if (token && dec && typeof dec === 'object' && 'token' in dec && dec.token) {
        config.headers.Authorization = `Bearer ${dec.token}`;
      }
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// 🔹 Response interceptor
axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    const message = error.response?.data?.message;

    if ((message === "Not authorized" || message === "Session expired or inactive. Please log in again." || message === "No token provided") && !isHandlingUnauthorized) {
      isHandlingUnauthorized = true;
      // Show error notification
      requireStore().dispatch(
        showNotification({
          message: 'Session expired! Please Login again',
          type: "error",
          placement: "bottomRight",
        })
      );

      // Auto logout
      //   requireStore().dispatch(endSession());
      window.location.href = '/login';
    }

    return Promise.reject(error);
  }
);

export default axiosInstance;
