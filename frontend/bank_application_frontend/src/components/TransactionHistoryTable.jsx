import React, { useEffect, useState } from "react";
import { ArrowDownLeft, ArrowUpRight } from "lucide-react";

import { getAccountsByUser } from "../api/accountApi";
import { getTransactionHistory } from "../api/transactionApi";

function TransactionHistoryTable() {

    const [transactions, setTransactions] = useState([]);
    const [userAccounts, setUserAccounts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {

        const loadTransactions = async () => {

            try {

                // Get logged-in user's ID
                const userId = localStorage.getItem("userId");

                if (!userId) {
                    setError("User ID not found. Please login again.");
                    setLoading(false);
                    return;
                }


                // STEP 1: Get user's accounts
                const accountResponse = await getAccountsByUser(userId);

                const accounts = accountResponse.data;


                setUserAccounts(accounts);

                // If user has no accounts
                if (accounts.length === 0) {
                    setTransactions([]);
                    setLoading(false);
                    return;
                }

                // STEP 2: Get transaction history of every account
                const transactionResponses = await Promise.all(
                    accounts.map((account) =>
                        getTransactionHistory(account.accountNumber)
                    )
                );

             

                // STEP 3: Combine all transactions
                const allTransactions = transactionResponses.flatMap(
                    (response) => response.data
                );


                // STEP 4: Remove duplicate transactions
                const uniqueTransactions = Array.from(
                    new Map(
                        allTransactions.map((transaction) => [
                            transaction.id,
                            transaction
                        ])
                    ).values()
                );

                // STEP 5: Sort newest transaction first
                uniqueTransactions.sort(
                    (a, b) =>
                        new Date(b.date) - new Date(a.date)
                );

                setTransactions(uniqueTransactions);

            } catch (err) {

                console.error("Transaction History Error:", err);

                console.error(
                    "Status:",
                    err.response?.status
                );

                console.error(
                    "Response:",
                    err.response?.data
                );

                setError(
                    err.response?.data?.message ||
                    "Failed to load transaction history."
                );

            } finally {

                setLoading(false);

            }
        };

        loadTransactions();

    }, []);


    // Loading
    if (loading) {
        return (
            <div className="bg-[#16233d] border border-slate-700 rounded-3xl p-10 mt-6 text-center text-white">
                Loading transactions...
            </div>
        );
    }


    // Error
    if (error) {
        return (
            <div className="bg-[#16233d] border border-red-500 rounded-3xl p-10 mt-6 text-center text-red-400">
                {error}
            </div>
        );
    }


    // No transactions
    if (transactions.length === 0) {
        return (
            <div className="bg-[#16233d] border border-slate-700 rounded-3xl p-10 mt-6 text-center text-slate-400">
                No transactions found.
            </div>
        );
    }


    // Account numbers belonging to logged-in user
    const userAccountNumbers = userAccounts.map(
        (account) => account.accountNumber
    );


    return (
        <div className="bg-[#16233d] border border-slate-700 rounded-3xl mt-6 overflow-hidden">

            <div className="overflow-x-auto">

                <table className="w-full">

                    <thead className="bg-[#111c31]">

                        <tr className="text-left text-slate-400 text-sm">

                            <th className="px-6 py-4">
                                Transaction
                            </th>

                            <th className="px-6 py-4">
                                Date
                            </th>

                            <th className="px-6 py-4">
                                Account
                            </th>

                            <th className="px-6 py-4">
                                Type
                            </th>

                            <th className="px-6 py-4">
                                Amount
                            </th>

                            <th className="px-6 py-4">
                                Status
                            </th>

                        </tr>

                    </thead>


                    <tbody>

                        {transactions.map((transaction) => {

                            // Check whether user's account was sender
                            const isDebit =
                                userAccountNumbers.includes(
                                    transaction.fromAccount
                                );

                            // Check whether user's account was receiver
                            const isCredit =
                                userAccountNumbers.includes(
                                    transaction.toAccount
                                ) && !isDebit;


                            const accountNumber = isDebit
                                ? transaction.fromAccount
                                : transaction.toAccount;


                            const description = isDebit
                                ? `Transfer to ${transaction.toAccount}`
                                : `Transfer from ${transaction.fromAccount}`;


                            const type = isDebit
                                ? "Debit"
                                : "Credit";


                            return (

                                <tr
                                    key={transaction.id}
                                    className="border-t border-slate-700 text-white hover:bg-[#1b2b48]"
                                >

                                    {/* Transaction */}
                                    <td className="px-2 py-2">

                                        <div className="flex items-center gap-3">

                                            <div
                                                className={`p-2 rounded-full ${
                                                    isDebit
                                                        ? "bg-red-500/10"
                                                        : "bg-green-500/10"
                                                }`}
                                            >

                                                {isDebit ? (
                                                    <ArrowUpRight
                                                        className="w-5 h-5 text-red-400"
                                                    />
                                                ) : (
                                                    <ArrowDownLeft
                                                        className="w-5 h-5 text-green-400"
                                                    />
                                                )}

                                            </div>


                                            <div>

                                                <p className="font-medium">
                                                    {description}
                                                </p>

                                                <p className="text-xs text-slate-500">
                                                    Transaction ID: #{transaction.id}
                                                </p>

                                            </div>

                                        </div>

                                    </td>


                                    {/* Date */}
                                    <td className="px-2 py-2">

                                        <p className="text-sm text-slate-300">
                                            {new Date(
                                                transaction.date
                                            ).toLocaleDateString("en-IN")}
                                        </p>

                                        <p className="text-xs text-slate-500">
                                            {new Date(
                                                transaction.date
                                            ).toLocaleTimeString("en-IN")}
                                        </p>

                                    </td>


                                    {/* Account */}
                                    <td className="px-2 py-2">

                                        <p className="text-sm text-slate-300">
                                            {accountNumber}
                                        </p>

                                    </td>


                                    {/* Type */}
                                    <td className="px-6 py-5">

                                        <span
                                            className={`px-3 py-1 rounded-full text-xs font-medium ${
                                                isDebit
                                                    ? "bg-red-500/10 text-red-400"
                                                    : "bg-green-500/10 text-green-400"
                                            }`}
                                        >
                                            {type}
                                        </span>

                                    </td>


                                    {/* Amount */}
                                    <td className="px-6 py-5">

                                        <p
                                            className={`font-semibold ${
                                                isDebit
                                                    ? "text-red-400"
                                                    : "text-green-400"
                                            }`}
                                        >
                                            {isDebit ? "- " : "+ "}
                                            ₹
                                            {Number(
                                                transaction.amount
                                            ).toLocaleString("en-IN")}
                                        </p>

                                    </td>


                                    {/* Status */}
                                    <td className="px-6 py-5">

                                        <span className="px-3 py-1 rounded-full text-xs font-medium bg-green-500/10 text-green-400">
                                            COMPLETED
                                        </span>

                                    </td>

                                </tr>

                            );

                        })}

                    </tbody>

                </table>

            </div>

        </div>
    );
}

export default TransactionHistoryTable;