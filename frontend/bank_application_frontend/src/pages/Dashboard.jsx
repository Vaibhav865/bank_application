import { useEffect, useState } from "react";
import { getAccountsByUser } from "../api/accountApi";
import DashboardStatus from "../components/DashboardStatus";
import QuickActions from "../components/QuickActions";
import React from "react";
import { getTransactionHistory } from "../api/transactionApi";
import { getMyLoans } from "../api/loanApi";

function Dashboard() {

    const [accounts, setAccounts] = useState([]);
    const [transactionCount, setTransactionCount] = useState(0);
    const [loans, setLoans] = useState([]);


    useEffect(() => {

        const userId = localStorage.getItem("userId");


        if (!userId) {
            return;
        }

        getAccountsByUser(userId)
            .then(async (response) => {


                const userAccounts = response.data;

                setAccounts(userAccounts);

                // Get transactions for every account
                const transactionResponses = await Promise.all(
                    userAccounts.map((account) =>
                        getTransactionHistory(account.accountNumber)
                    )
                );

                // Combine all transactions
                const allTransactions = transactionResponses.flatMap(
                    (response) => response.data
                );


                setTransactionCount(allTransactions.length);
            })
            .catch((error) => {

                console.error("Dashboard API error:", error);
                console.error("Status:", error.response?.status);
                console.error("Response:", error.response?.data);

            });

        getMyLoans()
            .then((response) => {


                setLoans(response.data);

            })
            .catch((error) => {

                console.error("Loan API error:", error);
                console.error("Status:", error.response?.status);
                console.error("Response:", error.response?.data);

            });

    }, []);

    const totalBalance = accounts.reduce(
        (total, account) => total + Number(account.balance),
        0
    );

    const activeLoanCount = loans.filter(
        (loan) => loan.status === "APPROVED"
    ).length;

    const pendingLoanCount = loans.filter(
        (loan) => loan.status === "PENDING"
    ).length;

        const name = localStorage.getItem("name");


    return (
        < >
            <div className="text-white    ">
                <div className="">
                    <p className="text-4xl font-bold">Welcome back, {name}!</p>
                    <p className="text-[#90A1B9] font-bold">Here is your financial overview for today.</p>
                </div>
                <div className=" flex   p-2  ">
                    <div className="w-[70%]  h-[60%]">
                        <DashboardStatus
                            accounts={accounts}
                            totalBalance={totalBalance}
                            transactionCount={transactionCount}
                            activeLoanCount={activeLoanCount}
                            pendingLoanCount={pendingLoanCount}
                        />
                    </div>
                    <div className="w-[30%] h-[40%] border mt-4 bg-[#1D293D] rounded-2xl">
                        <QuickActions />
                    </div>
                </div>

            </div>


        </>

    );
}

export default Dashboard;