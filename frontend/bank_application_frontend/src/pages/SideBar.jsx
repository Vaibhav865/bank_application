import {
    LayoutDashboard,
    SendHorizontal,
    Landmark,
    ClipboardClock,
    History,
    Settings,
    LogOut
} from "lucide-react";

import { NavLink, useNavigate } from "react-router-dom";

function SideBar() {

    const navigate = useNavigate();

    const role = localStorage.getItem("role");
    const name = localStorage.getItem("name");

    const menuItems = [
        {
            name: "Dashboard",
            icon: LayoutDashboard,
            path: "/dashboard"
        },
        {
            name: "Transfer Money",
            icon: SendHorizontal,
            path: "/transaction/transfer"
        },
        {
            name: "Apply Loan",
            icon: Landmark,
            path: "/loan/apply"
        },
        {
            name: "Pending Loans",
            icon: ClipboardClock,
            path: "/loan/pending",
            adminOnly: true
        },
        {
            name: "Transaction History",
            icon: History,
            path: "/transaction/history"
        },
        {
            name: "Settings",
            icon: Settings,
            path: "/settings"
        },
    ];

    const handleLogout = () => {

        localStorage.removeItem("token");
        localStorage.removeItem("email");
        localStorage.removeItem("userId");
        localStorage.removeItem("role");
        localStorage.removeItem("name");

        navigate("/");
    };

    return (
        <div className="h-full bg-[#081226] text-white p-6 flex flex-col">

            <div className="space-y-3 border-b border-white/15 pb-4">

                {menuItems
                    .filter((item) => !item.adminOnly || role === "ADMIN")
                    .map((item, index) => {

                        const Icon = item.icon;

                        return (
                            <NavLink
                                key={index}
                                to={item.path}
                                className={({ isActive }) =>
                                    `flex items-center gap-3 px-3 py-2 rounded-xl !no-underline hover:no-underline transition ${
                                        isActive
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
                    Signed in as {name}
                </div>

                <div
                    onClick={handleLogout}
                    className="flex items-center gap-2 px-4 text-red-500 cursor-pointer hover:text-red-400 transition"
                >
                    <LogOut className="h-5 w-5" />

                    <span>
                        Sign Out
                    </span>

                </div>

            </div>

        </div>
    );
}

export default SideBar;