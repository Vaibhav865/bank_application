import React, { useState } from "react";
import { Lock } from "lucide-react";
import { changePassword } from "../api/userApi";

function UpdateCredentials() {

    const [currentPassword, setCurrentPassword] = useState("");
    const [newPassword, setNewPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");

    const [loading, setLoading] = useState(false);

    const handleUpdatePassword = async () => {

=
        if (!currentPassword || !newPassword || !confirmPassword) {
            alert("Please fill all password fields.");
            return;
        }

        if (newPassword !== confirmPassword) {
            alert("Passwords do not match.");
            return;
        }

        try {

            setLoading(true);

            const passwordData = {
                currentPassword: currentPassword,
                newPassword: newPassword
            };


            const response = await changePassword(passwordData);


            alert("Password updated successfully");

            setCurrentPassword("");
            setNewPassword("");
            setConfirmPassword("");

        } catch (error) {

            console.error("Password error:", error);
            console.error("Status:", error.response?.status);
            console.error("Data:", error.response?.data);

            alert(
                error.response?.data?.message ||
                "Password update failed"
            );

        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            <div className="w-[35%] text-[#62748E] rounded-2xl bg-[#1D293D] py-3 px-6">

                <div className="flex items-center gap-2 border-b border-slate-700 pb-3 mb-3">

                    <Lock className="h-5 w-5 text-blue-500 shrink-0" />

                    <h6 className="text-lg font-semibold text-white leading-none pt-2">
                        Change Password
                    </h6>

                </div>

                <div className="text-[#62748E]">

                    <label
                        htmlFor="currentPassword"
                        className="block text-sm font-medium"
                    >
                        Current Password
                    </label>

                    <input
                        type="password"
                        id="currentPassword"
                        placeholder="Current password"
                        value={currentPassword}
                        onChange={(e) =>
                            setCurrentPassword(e.target.value)
                        }
                        className="mt-1 block w-full bg-[#0D172B] border border-gray-300 rounded-xl p-2 shadow-sm focus:ring-blue-500 focus:border-blue-500 outline-none"
                    />

                    <label
                        htmlFor="newPassword"
                        className="block text-sm font-medium mt-4"
                    >
                        New Password
                    </label>

                    <input
                        type="password"
                        id="newPassword"
                        placeholder="New password"
                        value={newPassword}
                        onChange={(e) =>
                            setNewPassword(e.target.value)
                        }
                        className="mt-1 block w-full bg-[#0D172B] border border-gray-300 rounded-xl p-2 shadow-sm focus:ring-blue-500 focus:border-blue-500 outline-none"
                    />

                    <label
                        htmlFor="confirmPassword"
                        className="block text-sm font-medium mt-4"
                    >
                        Confirm New Password
                    </label>

                    <input
                        type="password"
                        id="confirmPassword"
                        placeholder="Confirm new password"
                        value={confirmPassword}
                        onChange={(e) =>
                            setConfirmPassword(e.target.value)
                        }
                        className="mt-1 block w-full bg-[#0D172B] border border-gray-300 rounded-xl p-2 shadow-sm focus:ring-blue-500 focus:border-blue-500 outline-none"
                    />

                    <button
                        onClick={handleUpdatePassword}
                        disabled={loading}
                        className="mt-4 w-full !rounded-xl bg-blue-600 px-4 py-2 text-white hover:bg-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {loading
                            ? "Updating..."
                            : "Update Password"
                        }
                    </button>

                </div>

            </div>
        </>
    );
}

export default UpdateCredentials;