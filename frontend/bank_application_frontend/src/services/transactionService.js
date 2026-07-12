import api from "../api/axiosConfig";

export const transferMoney = (data) =>{
    return api.post("/transactions/transfer", data);
};

export const getHistory = () =>{
    return api.get("/transactions/history");
};