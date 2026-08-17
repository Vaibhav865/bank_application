import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "../pages/Login";

import Layout from "../pages/Layout";

import Settings from "../components/Settings";

import Dashboard from "../pages/Dashboard";

import ApplyLoan from "../pages/loans/ApplyLoan";

import PendingLoans from "../pages/loans/PendingLoans";

import TransferMoney from "../pages/transaction/TransferMoney";

import TransactionHistory from "../pages/transaction/TransactionHistory";




function AppRoutes() {
    return (

        <BrowserRouter>


            <Routes>
                <Route path="/" element={<Login />} />

                <Route element={<Layout />}>
                    <Route path="/dashboard" element={<Dashboard />} />
                    <Route path="/loan/apply" element={<ApplyLoan />} />
                    <Route path="/loan/pending" element={<PendingLoans />} />
                    <Route path="/transaction/transfer" element={<TransferMoney />} />
                    <Route path="/transaction/history" element={<TransactionHistory />} />
                    <Route path="/settings" element={<Settings />} />
                </Route>
            </Routes>



        </BrowserRouter>


    )
};

export default AppRoutes;