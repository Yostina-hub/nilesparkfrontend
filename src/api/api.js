import axios from "axios";
import { useTokenStore } from "../services/tokenStore";

export const api = axios.create({
  baseURL: import.meta.env.VITE_BASE_URL,

});


api.interceptors.request.use((config) => {
  const token = useTokenStore.getState().accessToken;
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});


api.interceptors.response.use(
  (response) => response,
  async (error) => {
    console.log(error , 'new error')
    const originalRequest = error.config;

    
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;
      try {
        
        const { data } = await axios.post(
          `${import.meta.env.VITE_BASE_URL}/auth/refresh`,
          {},
          { withCredentials: true } 
        );
        console.log(data,'refresh')

     
        useTokenStore.getState().setAccessToken(data.accessToken);

       
        originalRequest.headers.Authorization = `Bearer ${data.accessToken}`;
        return api(originalRequest);
      } catch (err) {
        console.error("Refresh token failed:", err);
        useTokenStore.getState().clearTokens();
        window.location.href = "/logins"; 
      }
    }

    return Promise.reject(error);
  }
);
