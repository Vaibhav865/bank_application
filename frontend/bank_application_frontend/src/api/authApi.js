import api from "./axiosConfig";

export const loginUser = (loginData) => {  
    return api.post("/auth/login", loginData);
};