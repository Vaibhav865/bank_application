import React from 'react'
import { Lock } from "lucide-react";

function UpdateCredentials() {
    return (
        <>
            <div className='w-[35%]  text-[#62748E] rounded-2xl bg-[#1D293D] py-3 px-6'>

                <div className="flex items-center gap-2 border-b border-slate-700 pb-3 mb-3">
                    <Lock className="h-5 w-5 text-blue-500 shrink-0" />
                    <h6 className="text-lg font-semibold text-white leading-none pt-2">
                        Change Password
                    </h6>
                </div>

                <div className='text-[#62748E]'>
                    <label htmlFor="currentPassword" className="block text-sm font-medium ">
                        Current Password
                    </label>
                    <input
                        type="password"
                        id="currentPassword" placeholder='current password'
                        className="mt-1 block w-full border  items-center bg-[#0D172B] border-gray-300 rounded-xl p-1 shadow-sm focus:ring-blue-500 focus:border-blue-500"
                    />

                    <label htmlFor="newPassword" className="block text-sm font-medium  mt-4">
                        New Password
                    </label>
                    <input
                        type="password" placeholder='New Password
'
                        id="newPassword"
                        className="mt-1 block w-full border bg-[#0D172B] border-gray-300 rounded-xl p-1 shadow-sm focus:ring-blue-500 focus:border-blue-500"
                    />

                    <label htmlFor="confirmPassword" className="block text-sm font-medium  mt-4">
                        Confirm New Password
                    </label>
                    <input
                        type="password"
                        id="confirmPassword" placeholder='Update Password'
                        className="mt-1 block w-full border bg-[#0D172B] border-gray-300 rounded-xl p-1 shadow-sm focus:ring-blue-500 focus:border-blue-500"
                    />
                    <button className="mt-4 w-full !rounded-xl bg-blue-600 px-4 py-2 text-white hover:bg-blue-500">
                        Update Password
                    </button>
                </div>

            </div>

        </>
    )
}

export default UpdateCredentials