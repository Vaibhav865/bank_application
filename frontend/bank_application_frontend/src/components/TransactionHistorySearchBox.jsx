import React from 'react'

import { Search } from 'lucide-react';

function TransactionHistorySearchBox() {
  return (
    <>
      <div className='text-white flex mb-6 justify-between  rounded-2xl p-3 bg-[#1D293D] pl-4 pr-4 gap-2 items-center'>

        <div className='text-slate-400 bg-[#0F172B] flex rounded-2xl gap-1 items-center border w-90 p-2 pl-4 pr-4  '>
          <Search className='h-5 w-5 ' />
          <input type="text" className='outline-none w-full ' placeholder="Search transactions ID, description, beneficiary, account ..." />
        </div>
        <div>
          <select name="" id="" className='bg-[#0F172B] text-white text-sm rounded-2xl border border-slate-700 px-2 py-2  pr-10 w-44 outline-none '>
            <option value="">All Types</option>
            <option value="">Salary & Income </option>
            <option value=""> Shopping & Expenses </option>
            <option value="">Bank Transfer</option>
            <option value="">Utility Bills</option>
            <option value="">Food & Drinks</option>
          </select>
        </div>

        <div>
          <select name="" id="" className='bg-[#0F172B] text-white text-sm rounded-2xl border border-slate-700 px-2 py-2  pr-10 w-44 outline-none '>
            <option value="">All Status</option>
            <option value="">Completed </option>
            <option value="">Pending </option>
            <option value="">Failed</option>
          </select>
        </div>

      </div>
    </>
  )
}

export default TransactionHistorySearchBox