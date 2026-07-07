import axios from "axios";

const API = "https://jsonplaceholder.typicode.com/users";

export const getUsers = async () => {
  const response = await axios.get(API);
  return response.data;
};

export const getUserById = async (id) => {
  const response = await axios.get(`${API}/${id}`);
  return response.data;
};