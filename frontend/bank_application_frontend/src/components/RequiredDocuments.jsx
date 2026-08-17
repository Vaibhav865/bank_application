import React from "react";
import { FileText } from "lucide-react";

function RequiredDocuments() {
  const documents = [
    "Government-issued ID (Passport, Driver's License)",
    "Last 3 months proof of income (Paystubs, Bank statements)",
    "Proof of address (Utility bill, Lease agreement)",
    "Tax returns for past 2 years (Self-employed only)",
  ];

  return (
    <div className="w-70 h-80 max-w-sm rounded-3xl border-1 border-slate-700   bg-slate-800 p-6 text-white">
      <div className="flex items-center gap-3">
        <FileText className="h-5 w-5 text-blue-400" />
        <h5 className=" font-bold">Required Documents</h5>
      </div>

      <div className=" mt-2 border-t border-slate-700"></div>

      <p className="mb-2 mt-2 text-sm leading-6 text-slate-400">
        Ensure you have copies ready for post-approval verification:
      </p>

      <div className="">
        {documents.map((doc, index) => (
          <div key={index} className="flex items-center justify-center  gap-3">
            <div className="flex h-4 w-4 mb-3 shrink-0 items-center justify-center rounded-full bg-blue-900 text-xs font-semibold text-blue-300">
              {index + 1}
            </div>
            <p className="text-sm leading-4 text-slate-300">
              {doc}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default RequiredDocuments;