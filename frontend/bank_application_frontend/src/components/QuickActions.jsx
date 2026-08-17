import React from "react";
import { useNavigate } from "react-router-dom";
import {
  Coins,
  Receipt,
  FileSpreadsheet,
  FileCheckCorner,
} from "lucide-react";

function QuickActions() {
  const navigate = useNavigate();

  const data = [
    {
      icon: Coins,
      title: "Transfer Money",
      path: "/transaction/transfer",
    },
    {
      icon: Receipt,
      title: "Apply Loan",
      path: "/loan/apply",
    },
    {
      icon: FileSpreadsheet,
      title: "Transactions",
      path: "/transaction/history",
    },
    {
      icon: FileCheckCorner,
      title: "Loan Status",
      path: "/loan/pending",
    },
  ];

  return (
    <div className="mt-3 mb-3 mx-3 ">
      <p className="text-xl font-semibold text-white mb-2">
        Quick Actions
      </p>

      <div className="grid grid-cols-2 gap-3">
        {data.map((item, index) => {
          const Icon = item.icon;

          return (
            <div
              key={index}
              onClick={() => navigate(item.path)}
              className="cursor-pointer flex flex-col items-center justify-center rounded-2xl border border-slate-700 bg-[#151E32]
               text-white transition-all px-3 py-2 duration-200 hover:border-blue-500 hover:bg-[#1b2b49]"
            >
              <Icon className="h-9  w-9 bg-[#162140] rounded-full p-2 text-blue-500 my-2" />
              <p className="text-sm   font-medium text-center">
                {item.title}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default QuickActions;