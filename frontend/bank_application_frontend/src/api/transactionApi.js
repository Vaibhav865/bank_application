import api from "./axiosConfig";

export const getTransactionHistory = (accountNumber) => {
    return api.get(`/api/transactions/history/${accountNumber}`);
};

export const transferMoney = (transferData) => {
    return api.post("/api/transactions/transfer", transferData);
};