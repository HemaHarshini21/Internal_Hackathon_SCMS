import axiosInstance from "./axiosConfig";

export const createComplaint = (data) => {
  return axiosInstance.post("/api/complaints", data);
};

export const getMyComplaints = () => {
  return axiosInstance.get("/api/complaints/my");
};

export const getAllComplaints = (params) => {
  return axiosInstance.get("/api/complaints", { params });
};

export const updateComplaint = (id, data) => {
  return axiosInstance.put(`/api/complaints/${id}`, data);
};
