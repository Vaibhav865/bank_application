import api from "../api/axiosConfig";

export const applyLoan = (loan) =>{
    return api.post("/loans/apply" , loan);
};

export const getPendingLoans = () =>{
    return api.get("/loans/pending");
};

export const approveLoan = (id) =>{
    return api.get(`/loans/approve/${id}`);
};

export const rejectLoan = (id) =>{
    return api.put(`/loans/reject/${id}`);
};