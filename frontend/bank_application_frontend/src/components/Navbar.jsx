import React from "react";
import { Search, BellDot, LogOut } from "lucide-react";
import { useNavigate } from "react-router-dom";

function Navbar() {

    const navigate = useNavigate();

    const handleLogout = () => {
        // Remove authentication data
        localStorage.removeItem("token");
        localStorage.removeItem("email");
        localStorage.removeItem("userId");
        localStorage.removeItem("role");
        localStorage.removeItem("name");

        // Redirect to login page
        navigate("/");
    };

    return (
        <nav className="flex items-center bg-[#1D293D] fixed top-0 left-0 h-16 w-full pl-[5%] pr-[5%]">

            <div className="flex justify-between w-full align-middle items-center">

                <div>
                    <span className="text-2xl text-[#4FA0FD]">
                        Smart Banking System
                    </span>
                </div>

                <div className="gap-6 text-amber-50 flex items-center">

                    <div className="flex gap-2 h-8 justify-center items-center border rounded-full">
                        <Search className="m-2 w-4 h-4" />

                        <input
                            className="w-60 text-[10px] outline-none p-1 rounded-2xl"
                            type="text"
                            placeholder="Search Transaction ,ID or card.."
                        />
                    </div>

                    <BellDot />

                    <img
                        className="w-8 h-8 rounded-full"
                        src="YOUR_EXISTING_IMAGE"
                        alt="Profile"
                    />

                    <LogOut
                        className="cursor-pointer hover:text-red-400 transition"
                        onClick={handleLogout}
                    />

                </div>

            </div>

        </nav>
    );
}

export default Navbar;