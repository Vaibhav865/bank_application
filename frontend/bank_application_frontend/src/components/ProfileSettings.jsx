import React from 'react'
import { User, Shield, Save } from "lucide-react";


function ProfileSettings() {
    return (
        <>


            <div className="grid grid-cols-1 gap-2 lg:grid-cols-3">
                {/* Left form */}
                <div className="rounded-3xl  border-slate-700 text-white h-fit bg-[#16233d] p-6 lg:col-span-2">
                    <p className="mb-2 text-xl font-semibold">
                        Personal Ledger Info
                    </p>

                    <div className="mb-6 border-b border-slate-700"></div>

                    <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                        <div>
                            <label className="mb-2 block text-xs font-semibold uppercase tracking-wide text-slate-400">
                                First name
                            </label>
                            <input
                                defaultValue="Alexia"
                                className="w-full rounded-2xl border border-slate-700 bg-[#081226] px-3 py-2 outline-none focus:border-blue-500"
                            />
                        </div>

                        <div>
                            <label className="mb-2 block text-xs font-semibold uppercase tracking-wide text-slate-400">
                                Last name
                            </label>
                            <input
                                defaultValue="Vance"
                                className="w-full rounded-2xl border border-slate-700 bg-[#081226] px-3 py-2 outline-none focus:border-blue-500"
                            />
                        </div>

                        <div>
                            <label className="mb-2 block text-xs font-semibold uppercase tracking-wide text-slate-400">
                                Email address
                            </label>
                            <input
                                defaultValue="alexia.vance@example.com"
                                className="w-full rounded-2xl border border-slate-700 bg-[#081226] px-3 py-2 outline-none focus:border-blue-500"
                            />
                        </div>

                        <div>
                            <label className="mb-2 block text-xs font-semibold uppercase tracking-wide text-slate-400">
                                Phone number
                            </label>
                            <input
                                defaultValue="+1 (555) 123-4567"
                                className="w-full rounded-2xl border border-slate-700 bg-[#081226] px-3 py-2 outline-none focus:border-blue-500"
                            />
                        </div>
                    </div>

                    <div className="mt-8 border-t border-slate-700 pt-6">
                        <div className="flex justify-end">
                            <button className="flex items-center gap-2 !rounded-2xl bg-blue-600 px-4 py-3 font-medium hover:bg-blue-500">
                                <Save className="h-4 w-4" />
                                Save Changes
                            </button>
                        </div>
                    </div>
                </div>

                {/* Right profile card */}
                <div className="rounded-3xl  text-white border-slate-700 bg-[#16233d] p-4 w-76 h-fit">
                    <div className="flex flex-col items-center text-center">
                        <img
                            src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=160&q=80"
                            alt="Profile"
                            className="mb-2 h-24 w-24 rounded-full border-4 border-slate-600 object-cover"
                        />

                        <h3 className="text-xl font-semibold">Alexia Vance</h3>
                        <p className="mt-1 text-slate-400">
                            alexia.vance@example.com
                        </p>

                        <div className=" rounded-full bg-emerald-900/40 px-4 py-2 text-xs font-semibold text-emerald-400">
                            VERIFIED CLIENT
                        </div>
                    </div>

                    <div className="my-6 border-t border-slate-700"></div>

                    <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                            <span className="text-slate-400">Member Since:</span>
                            <span className="font-medium">Oct 2021</span>
                        </div>

                        <div className="flex justify-between text-sm">
                            <span className="text-slate-400">Client Tier:</span>
                            <span className="font-medium text-blue-400">
                                Premium Account
                            </span>
                        </div>
                    </div>
                </div>
            </div>
        
        
        
        
        </>

  )
}

export default ProfileSettings