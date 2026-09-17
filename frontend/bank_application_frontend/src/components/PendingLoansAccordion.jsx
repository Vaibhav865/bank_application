import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { approveLoan, rejectLoan } from "../api/loanApi";


function PendingLoansAccordion({ loan, onLoanProcessed  }) {

    const [open, setOpen] = useState(false);

    const applicantName =
        loan.user?.name ||
        loan.user?.fullName ||
        loan.user?.email ||
        "Unknown Applicant";


    const handleApprove = async (e) => {
        e.stopPropagation();

        try {
            const response = await approveLoan(loan.id);


             onLoanProcessed(loan.id);

        } catch (error) {
            console.error("Approve loan error:", error);
        
        }
    };

    const handleReject = async (e) => {
    e.stopPropagation();

    try {
        const response = await rejectLoan(loan.id);


        onLoanProcessed(loan.id);

    } catch (error) {
        console.error("Reject loan error:", error);
    }
};


    return (
        <div className="w-full max-w-5xl mx-auto">

            <div
                onClick={() => setOpen(!open)}
                className="cursor-pointer rounded-3xl border-blue-900/40 bg-[#16233d] px-4 py-4 transition-all duration-300 hover:border-blue-700"
            >

                <div className="flex items-center justify-between">

                    {/* Left section */}
                    <div className="flex items-center gap-2">

                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#162556] text-[#50A2FF] text-sm font-bold">
                            {applicantName
                                .substring(0, 2)
                                .toUpperCase()}
                        </div>

                        <div>

                            <div className="flex items-center gap-3">

                                <h5 className="text-sm font-semibold text-white">
                                    {applicantName}
                                </h5>

                                <span className="text-sm text-slate-400">
                                    {loan.appliedOn
                                        ? new Date(loan.appliedOn).toLocaleDateString()
                                        : "N/A"}
                                </span>

                            </div>

                            <div className="mt-1 flex items-center gap-2 text-sm text-slate-300">

                                <span className="font-medium">
                                    Loan Application
                                </span>

                                <span className="text-slate-500">
                                    •
                                </span>

                                <span>
                                    ID: #{loan.id}
                                </span>

                            </div>

                        </div>

                    </div>

                    {/* Right section */}
                    <div className="flex items-center gap-4">

                        <div className="text-right">

                            <div className="text-xl font-bold tracking-tight text-white">
                                ₹{Number(loan.amount).toLocaleString("en-IN")}
                            </div>

                            <div className="text-[12px] text-slate-400">
                                Requested Principal
                            </div>

                        </div>

                        <span className="rounded-full text-[#90A1B9] bg-[#0F172B] px-2 py-2 text-xs font-semibold uppercase tracking-wide">
                            {loan.status}
                        </span>

                        <ChevronDown
                            className={`h-5 w-5 text-slate-400 transition-transform duration-300 ${open ? "rotate-180" : ""
                                }`}
                        />

                    </div>

                </div>

                {/* Expandable content */}
                {open && (

                    <div className="mt-5 border-t border-slate-700 pt-5 text-slate-300">

                        <div className="grid grid-cols-2 gap-4 text-sm">

                            <div>
                                <p className="text-slate-400">
                                    Applicant
                                </p>

                                <p>
                                    {applicantName}
                                </p>
                            </div>

                            <div>
                                <p className="text-slate-400">
                                    Loan Amount
                                </p>

                                <p>
                                    ₹{Number(loan.amount).toLocaleString("en-IN")}
                                </p>
                            </div>

                            <div>
                                <p className="text-slate-400">
                                    Status
                                </p>

                                <p>
                                    {loan.status}
                                </p>
                            </div>

                            <div>
                                <p className="text-slate-400">
                                    Loan ID
                                </p>

                                <p>
                                    #{loan.id}
                                </p>
                            </div>

                            <div className="col-span-2">
                                <p className="text-slate-400">
                                    Reason
                                </p>

                                <p>
                                    {loan.reason || "No reason provided"}
                                </p>
                            </div>

                        </div>

                        <div className="mt-5 flex gap-3">

                            <button
                                onClick={handleApprove}
                                className="rounded-xl bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-500"
                            >
                                Approve
                            </button>

                            <button
                                onClick={handleReject}
                                className="rounded-xl border border-slate-600 px-4 py-2 text-sm font-medium text-slate-200 hover:bg-slate-800"
                            >
                                Reject
                            </button>
                        </div>

                    </div>
                )}

            </div>

        </div>
    );
}

export default PendingLoansAccordion;