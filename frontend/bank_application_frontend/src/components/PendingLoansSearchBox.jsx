import React from 'react'

import { Search } from 'lucide-react';


function PendingLoansSearchBox() {
    return (
        <>
            <div className='text-white flex mb-6 justify-between  rounded-2xl p-3 bg-[#1D293D] pl-4 pr-4 gap-2 items-center'>

                <div className='text-slate-400 bg-[#0F172B] flex rounded-2xl gap-1 items-center border w-90 p-2 pl-4 pr-4  '>
                    <Search className='h-5 w-5 ' />
                    <input type="text" className='outline-none w-full ' placeholder="Search applications..." />
                </div>
                <div>
                    <select name="" id="" className='bg-[#0F172B] text-white text-sm rounded-2xl border border-slate-700 px-2 py-2  pr-10 w-44 outline-none '>
                        <option value="">All Types</option>
                        <option value="">Mortgage</option>
                        <option value="">Personal</option>
                        <option value="">Business</option>
                        <option value="">Auto Loan</option>
                    </select>
                </div>

            </div>
        </>
    )
}

export default PendingLoansSearchBox