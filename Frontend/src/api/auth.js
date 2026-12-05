
import api from "./axiosConfig";

export const loginUser = async (username, password) => {
  const response = await api.post("token/", {
    username,
    password,
  });

  localStorage.setItem("access", response.data.access);
  localStorage.setItem("refresh", response.data.refresh);

  return response.data;
};

export const registerUser = async (username, password) => {
  const response = await api.post("users/register/", {
    username,
    password,
  });

  return response.data;
};
