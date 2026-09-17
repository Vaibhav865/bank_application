import api from "./axiosConfig";

export const getMyLoans = () => {
    return api.get("/api/loans/my-loans");
};

export const applyLoan = (loanData) => {
    return api.post("/api/loans/apply", loanData);
};

export const getPendingLoans = () => {
    return api.get("/api/loans/pending");
};

export const approveLoan = (id) => {
    return api.put(`/api/loans/approve/${id}`);
};

export const rejectLoan = (id) => {
    return api.put(`/api/loans/reject/${id}`);
};