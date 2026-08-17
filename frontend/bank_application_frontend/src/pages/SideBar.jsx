import {
  LayoutDashboard,
  SendHorizontal,
  Landmark,
  ClipboardClock,
  History,
  Settings,
  LogOut
} from "lucide-react";

import { NavLink } from "react-router-dom";

function SideBar() {
  const menuItems = [
    { name: "Dashboard", icon: LayoutDashboard, path: "/dashboard" },
    { name: "Transfer Money", icon: SendHorizontal, path: "/transaction/transfer" },
    { name: "Apply Loan", icon: Landmark, path: "/loan/apply" },
    { name: "Pending Loans", icon: ClipboardClock, path: "/loan/pending" },
    { name: "Transaction History", icon: History, path: "/transaction/history" },
    { name: "Settings", icon: Settings, path: "/settings" },
  ];

  return (
    // <div className="w-[18%]   not-last-of-type:  border-r h-fit border-white/15 bg-slate-900 text-white p-6">
    <div className="h-full bg-[#081226] text-white p-6 flex flex-col">
      <div className="space-y-3 border-b border-white/15 pb-4">
        {menuItems.map((item, index) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={index}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2 rounded-xl !no-underline hover:no-underline transition ${isActive
                  ? "bg-blue-600 text-white"
                  : "text-slate-300 hover:bg-slate-800 hover:text-white"
                }`
              }
            >
              <Icon size={15} />
              <span className="whitespace-nowrap no-underline">
                {item.name}
              </span>
            </NavLink>
          );
        })}
      </div>

      <div className="mt-4">
        <div className="rounded-2xl bg-[#151F33] text-sm p-3 mb-6">
          Signed in as Alexia Vance
        </div>

        <div className="flex items-center gap-2 px-4 text-red-500">
          <LogOut className="h-5 w-5" />
          <span>Sign Out</span>
        </div>
      </div>
    </div>
  );
}

export default SideBar;










