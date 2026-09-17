import React from "react";
import { Wallet, ArrowLeftRight, House, Hourglass } from "lucide-react";

function DashboardStatus({
  accounts,
  totalBalance,
  transactionCount,
  activeLoanCount,
  pendingLoanCount
}) {
  const data = [
    {
      title: "Total Balance",
      icon: Wallet,
      amount: `₹${totalBalance.toLocaleString("en-IN")}`,
    },
    {
      title: "Total Transactions",
      icon: ArrowLeftRight,
      amount: transactionCount,
    },
    {
      title: "Active Loans",
      icon: House,
      amount: activeLoanCount,
    },
    {
      title: "Pending Loans",
      icon: Hourglass,
      amount: pendingLoanCount,
    },
  ];

  return (
    <div className="grid grid-cols-2 gap-4 m-4">
      {data.map((item, index) => {
        const Icon = item.icon;

        return (
          <div
            key={index}
            className="bg-[#16233d] border border-slate-700 rounded-3xl p-4"
          >
            <div className="flex items-center justify-between">
              <p className="text-slate-400 text-sm">{item.title}</p>
              <Icon className="h-6 w-6 text-blue-500" />
            </div>

            <p className="text-3xl font-bold text-white mt-2">
              {item.amount}
            </p>
          </div>
        );
      })}
    </div>
  );
}

export default DashboardStatus;