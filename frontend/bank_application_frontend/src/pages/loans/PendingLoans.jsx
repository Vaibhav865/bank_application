import PendingLoansAccordion from "../../components/PendingLoansAccordion";
import PendingLoansSearchBox from "../../components/PendingLoansSearchBox";

function   PendingLoans(){
    return(

        <>
            <h2 className="text-white">Pending Loans Review</h2>
            <p className="text-slate-400 text-sm ">Review and manage all incoming and current loan applications.</p>
            <PendingLoansSearchBox />
            <PendingLoansAccordion/>
        </>

    );
}

export default   PendingLoans;