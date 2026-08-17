import React from 'react'
import TablePagination from './TablePagination'


function TransactionHistoryTable() {

    const transactions = [
        {
            id: 1,
            transactionId: "TRX-8921-A",
            date: "Oct 24, 2023",
            time: "14:32 PM",
            description: "Cloud Services Inc.",
            category: "Expense",
            account: "Checking Account",
            amount: 1250.0,
            type: "debit",
            status: "COMPLETED",
            icon: "CS"
        },
        {
            id: 2,
            transactionId: "TRX-8922-B",
            date: "Oct 23, 2023",
            time: "09:15 AM",
            description: "Salary Deposit",
            category: "Income",
            account: "Global Payroll",
            amount: 4800.0,
            type: "credit",
            status: "COMPLETED",
            icon: "SD"
        },
        {
            id: 3,
            transactionId: "TRX-8923-C",
            date: "Oct 22, 2023",
            time: "16:45 PM",
            description: "Federal Tax Payment",
            category: "Tax Payment",
            account: "Savings Account",
            amount: 3100.0,
            type: "debit",
            status: "FAILED",
            icon: "FT"
        },
        {
            id: 4,
            transactionId: "TRX-8924-D",
            date: "Oct 21, 2023",
            time: "11:00 AM",
            description: "Alex Johnson",
            category: "Transfer",
            account: "Checking Account",
            amount: 150.0,
            type: "debit",
            status: "PENDING",
            icon: "AJ"
        },
        {
            id: 5,
            transactionId: "TRX-8925-E",
            date: "Oct 22, 2023",
            time: "18:10 PM",
            description: "Grocery Store",
            category: "Expense",
            account: "Checking Account",
            amount: 145.2,
            type: "debit",
            status: "COMPLETED",
            icon: "GS"
        },
        {
            id: 6,
            transactionId: "TRX-8926-F",
            date: "Oct 21, 2023",
            time: "08:30 AM",
            description: "Electric Bill",
            category: "Utility",
            account: "Checking Account",
            amount: 85.0,
            type: "debit",
            status: "PENDING",
            icon: "EB"
        },
        {
            id: 7,
            transactionId: "TRX-8927-G",
            date: "Oct 19, 2023",
            time: "15:20 PM",
            description: "Online Transfer to Jane",
            category: "Transfer",
            account: "Checking Account",
            amount: 500.0,
            type: "debit",
            status: "COMPLETED",
            icon: "OT"
        }
    ];

    // export default transactions;



    return (
        <>
            <div className="rounded-3xl border-[1px] border-slate-700 bg-[#16233d] overflow-hidden">
                <table className="w-full border-separate border-spacing-">
                    <thead>
                        <tr className="border-b border-slate-700 text-left text-xs uppercase text-slate-400">
                            <th className="px-6 py-4">Transaction ID</th>
                            <th className="px-6 py-4">Date & Time</th>
                            <th className="px-6 py-4">Description</th>
                            <th className="px-6 py-4">Account</th>
                            <th className="px-6 py-4">Amount</th>
                            <th className="px-6 py-4">Status</th>
                        </tr>
                    </thead>

                    <tbody className='divide-y divide-slate-700'>
                        {transactions.map((tx) => (
                            <tr
                                key={tx.id}
                                className=" border-1 hover:bg-slate-800/30   last:border-b-0"
                            >
                                <td className="px-6 py-1 text-sm text-slate-300">
                                    {tx.transactionId}
                                </td>

                                <td className="px-6 py-1">
                                    <p className="font-semibold text-white">{tx.date}</p>
                                    <p className="text-xs text-slate-400">{tx.time}</p>
                                </td>

                                <td className="px-6 py-1">
                                    <div className="flex items-center gap-3">
                                        <div className="h-10 w-10 rounded-full bg-blue-900 flex items-center justify-center text-xs font-bold text-blue-300">
                                            {tx.icon}
                                        </div>

                                        <div>
                                            <p className="font-semibold text-white">
                                                {tx.description}
                                            </p>
                                            <p className="text-xs text-slate-400">
                                                {tx.category}
                                            </p>
                                        </div>
                                    </div>
                                </td>

                                <td className="px-6 py-1 text-sm text-white">
                                    {tx.account}
                                </td>

                                <td
                                    className={`px-6 py-1 font-semibold ${tx.type === "credit"
                                        ? "text-emerald-400"
                                        : "text-white"
                                        }`}
                                >
                                    {tx.type === "credit" ? "+" : "-"}$
                                    {tx.amount.toLocaleString()}
                                </td>

                                <td className="px-6 py-1">
                                    <span
                                        className={`rounded-full px-3 py-1 text-xs font-semibold ${tx.status === "COMPLETED"
                                            ? "bg-emerald-900/40 text-emerald-400"
                                            : tx.status === "FAILED"
                                                ? "bg-red-900/40 text-red-400"
                                                : "bg-orange-900/40 text-orange-400"
                                            }`}
                                    >
                                        {tx.status}
                                    </span>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                <div className="  border-slate-700 h-20 bg-[#16233d] overflow-hidden">
                    <table className="w-full">
                    <TablePagination />
                    </table>

                </div>
            </div>
            );
        </>

    )
}

export default TransactionHistoryTable