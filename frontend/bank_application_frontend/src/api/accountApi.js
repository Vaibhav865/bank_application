import api from "./axiosConfig";

export const getAccountsByUser = (userId) => {
    return api.get(`/api/accounts/user/${userId}`);
};

export const getAccountByNumber = (accountNumber) => {
    return api.get(`/api/accounts/${accountNumber}`);
};

export const getAccountBalance = (accountNumber) => {
    return api.get(`/api/accounts/${accountNumber}/balance`);
};