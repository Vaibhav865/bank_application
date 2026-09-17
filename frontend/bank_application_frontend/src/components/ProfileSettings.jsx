import React, { useState,useEffect} from "react";
import { Save } from "lucide-react";
import { updateUser, getUserById } from "../api/userApi";
function ProfileSettings() {

    const userId = localStorage.getItem("userId");

    const [name, setName] = useState(
        localStorage.getItem("name") || ""
    );

    const email = localStorage.getItem("email") || "";
    const role = localStorage.getItem("role") || "";

    const [phoneNo, setPhoneNo] = useState("");

    const [loading, setLoading] = useState(false);

    const handleSave = async () => {

        if (!userId) {
            alert("User information not found. Please login again.");
            return;
        }

        try {

            setLoading(true);

            const userData = {
                name: name,
                email: email,
                phoneNo: phoneNo
            };


            const response = await updateUser(userId, userData);


            // Update localStorage
            localStorage.setItem("name", response.data.name);
            localStorage.setItem("email", response.data.email);

            alert("Profile updated successfully");

        } catch (error) {

            console.error("Profile update error:", error);

            if (error.response?.status === 403) {
                alert("You are not allowed to update this profile.");
            } else if (error.response?.status === 401) {
                alert("Session expired. Please login again.");
            } else {
                alert(
                    error.response?.data?.message ||
                    "Failed to update profile"
                );
            }

        } finally {
            setLoading(false);
        }
    };


useEffect(() => {

    if (!userId) {
        return;
    }

    const loadUser = async () => {

        try {

            const response = await getUserById(userId);

            const user = response.data;

            setName(user.name || "");
            setPhoneNo(user.phoneNo || "");

            localStorage.setItem("name", user.name || "");
            localStorage.setItem("email", user.email || "");

        } catch (error) {

            console.error("Failed to load user:", error);

        }
    };

    loadUser();

}, [userId]);









    return (
        <div className="grid grid-cols-1 gap-2 lg:grid-cols-3">

            {/* Left form */}
            <div className="rounded-3xl border-slate-700 text-white h-fit bg-[#16233d] p-6 lg:col-span-2">

                <p className="mb-2 text-xl font-semibold">
                    Personal Ledger Info
                </p>

                <div className="mb-6 border-b border-slate-700"></div>

                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">

                    {/* Name */}
                    <div>
                        <label className="mb-2 block text-xs font-semibold uppercase tracking-wide text-slate-400">
                            Name
                        </label>

                        <input
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            className="w-full rounded-2xl border border-slate-700 bg-[#081226] px-3 py-2 outline-none focus:border-blue-500"
                        />
                    </div>

                    {/* Role */}
                    <div>
                        <label className="mb-2 block text-xs font-semibold uppercase tracking-wide text-slate-400">
                            Role
                        </label>

                        <input
                            value={role}
                            readOnly
                            className="w-full rounded-2xl border border-slate-700 bg-[#081226] px-3 py-2 text-slate-400 outline-none"
                        />
                    </div>

                    {/* Email */}
                    <div>
                        <label className="mb-2 block text-xs font-semibold uppercase tracking-wide text-slate-400">
                            Email address
                        </label>

                        <input
                            value={email}
                            readOnly
                            className="w-full rounded-2xl border border-slate-700 bg-[#081226] px-3 py-2 text-slate-400 outline-none"
                        />
                    </div>

                    {/* Phone */}
                    <div>
                        <label className="mb-2 block text-xs font-semibold uppercase tracking-wide text-slate-400">
                            Phone number
                        </label>

                        <input
                            value={phoneNo}
                            onChange={(e) => setPhoneNo(e.target.value)}
                            placeholder="Enter phone number"
                            className="w-full rounded-2xl border border-slate-700 bg-[#081226] px-3 py-2 outline-none focus:border-blue-500"
                        />
                    </div>

                </div>

                {/* Save */}
                <div className="mt-8 border-t border-slate-700 pt-6">

                    <div className="flex justify-end">

                        <button
                            onClick={handleSave}
                            disabled={loading}
                            className="flex items-center gap-2 !rounded-2xl bg-blue-600 px-4 py-3 font-medium hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-50"
                        >
                            <Save className="h-4 w-4" />

                            {loading
                                ? "Saving..."
                                : "Save Changes"
                            }
                        </button>

                    </div>

                </div>

            </div>

            {/* Right profile card */}
            <div className="rounded-3xl text-white border-slate-700 bg-[#16233d] p-4 w-76 h-fit">

                <div className="flex flex-col items-center text-center">

                    <div className="mb-2 flex h-24 w-24 items-center justify-center rounded-full border-4 border-slate-600 bg-blue-600 text-3xl font-bold">
                        {name
                            ? name.charAt(0).toUpperCase()
                            : "U"}
                    </div>

                    <h3 className="text-xl font-semibold">
                        {name || "User"}
                    </h3>

                    <p className="mt-1 text-slate-400">
                        {email}
                    </p>

                    <div className="mt-3 rounded-full bg-emerald-900/40 px-4 py-2 text-xs font-semibold text-emerald-400">
                        VERIFIED CLIENT
                    </div>

                </div>

                <div className="my-6 border-t border-slate-700"></div>

                <div className="space-y-2">

                    <div className="flex justify-between text-sm">
                        <span className="text-slate-400">
                            Account Role:
                        </span>

                        <span className="font-medium">
                            {role}
                        </span>
                    </div>

                    <div className="flex justify-between text-sm">
                        <span className="text-slate-400">
                            Account Status:
                        </span>

                        <span className="font-medium text-emerald-400">
                            ACTIVE
                        </span>
                    </div>

                </div>

            </div>

        </div>
    );
}

export default ProfileSettings;