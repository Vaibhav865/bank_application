import { useEffect, useState } from "react";
import PendingLoansAccordion from "../../components/PendingLoansAccordion";
import PendingLoansSearchBox from "../../components/PendingLoansSearchBox";
import { getPendingLoans } from "../../api/loanApi";

function PendingLoans() {

    const [loans, setLoans] = useState([]);

    useEffect(() => {
        getPendingLoans()
            .then((response) => {
                setLoans(response.data);
            })
            .catch((error) => {
                console.error("Pending loans API error:", error);
            });
    }, []);

    const handleLoanProcessed = (loanId) => {
        setLoans((currentLoans) =>
            currentLoans.filter((loan) => loan.id !== loanId)
        );
    };

    return (
        <>
            <h2 className="text-white">Pending Loans Review</h2>

            <p className="text-slate-400 text-sm">
                Review and manage all incoming and current loan applications.
            </p>

            <PendingLoansSearchBox />

            <div className="flex flex-col gap-4">
                {loans.map((loan) => (
                    <PendingLoansAccordion
                        key={loan.id}
                        loan={loan}
                        onLoanProcessed={handleLoanProcessed}
                    />
                ))}
            </div>
        </>
    );
}

export default PendingLoans;