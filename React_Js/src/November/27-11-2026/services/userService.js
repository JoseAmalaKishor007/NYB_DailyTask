
import axios from "axios";

const API = axios.create({
    baseURL: "https://jsonplaceholder.typicode.com",
    headers: {
        "Content-Type": "application/json"
    }
});

// GET
export const getUsersAxios = async () => {
    const response = await API.get("/users");
    return response.data;
};

// POST
export const createUserAxios = async (user) => {
    const response = await API.post("/users", user);
    return response.data;
};

// PUT
export const replaceUserAxios = async (id, user) => {
    const response = await API.put(`/users/${id}`, user);
    return response.data;
};

// PATCH
export const patchUserAxios = async (id, user) => {
    const response = await API.patch(`/users/${id}`, user);
    return response.data;
};

// DELETE
export const removeUserAxios = async (id) => {
    const response = await API.delete(`/users/${id}`);
    return response.data;
};
