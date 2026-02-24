import axiosInstance from "./axiosConfig";

export const loginUser = (data) => {
  return axiosInstance.post("/api/auth/login", data);
};
