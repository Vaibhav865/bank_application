import TransactionHistorySearchBox from "../../components/TransactionHistorySearchBox";
import TransactionHistoryTable from "../../components/TransactionHistoryTable";
import { Download } from "lucide-react";

function TransactionHistory() {
    return (
        <>
            <div className=" m-10">
                <div className="flex justify-between items-center mb-2  text-white">
                    <div>
                        <p className="text-4xl font-bold ">Transaction History</p>
                        <p className=" text-[#90A1B9]">Search and filter through your detailed financial transaction ledger.</p>
                    </div>
                    {/* <button className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-full   hover:bg-blue-700">
                        <Download className="h-4 w-4" />
                        Export report
                    </button> */}

                    <button className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 !rounded-2xl hover:bg-blue-700">
                        <Download className="h-4 w-4" />
                        Export report
                    </button>
                </div>
                <TransactionHistorySearchBox />
                <TransactionHistoryTable />
            </div>
        </>
    );
}

export default TransactionHistory;