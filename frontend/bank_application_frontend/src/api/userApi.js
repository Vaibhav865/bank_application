import api from "./axiosConfig";

export const getUserByEmail = (email) => {
    return api.get(`/user/email/${encodeURIComponent(email)}`);
};

export const updateUser = (userId, userData) => {
    return api.put(`/user/update/${userId}`, userData);
};

export const changePassword = (passwordData) => {
    
    return api.put("/user/change-password", passwordData)
        .then((response) => {
            return response;
        })
        .catch((error) => {
        
            throw error;
        });
};

export const getUserById = (userId) => {
    return api.get(`/user/${userId}`);
};