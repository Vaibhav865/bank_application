import React from 'react'

import { Search, DollarSign } from 'lucide-react'

function TransferForm() {
  return (
    <>
      <div className="bg-[#1E293B] rounded-xl  w-[85%] border-slate-700 px-6  text-white">

        <h3 className="text-xl pt-8  font-semibold">
          Transfer Details
        </h3>

        <hr className=" border-slate-600" />

        <div className="flex  flex-col gap-2">

          <div>
            <label className="block text-sm mb-2 text-gray-400">
              From Account
            </label>

            <input
              className="w-full rounded-lg bg-[#0F172A] outline-0 border-slate-600 p-2"
              type="text"
            />
          </div>

          <div>
            <label className="block text-sm mb-2  text-gray-400">
              To Account / Beneficiary
            </label>
            <div className=' pl-4 gap-2 rounded bg-[#0F172A] flex items-center'>

              <Search className='h-5 w-5 opacity-15 ' />
              <input placeholder='Search Beneficiaries or enter account number'
                className="w-full outline-0  border-slate-600 p-2"
                type="text"
              />

            </div>
          </div>

          <div>
            <label className="block text-sm mb-2 text-gray-400">
              Amount
            </label>
            <div className=' pl-4 gap-2 rounded bg-[#0F172A] flex items-center'>

              <DollarSign className='h-5 w-5 opacity-15 ' />
              <input placeholder='0.00'
                className="w-full outline-0  border-slate-600 p-2"
                type="text"
              />

            </div>
          </div>

          <div>
            <label className="block text-sm mb-2  text-gray-400">
              Remarks (Optional)
            </label>

            <textarea placeholder='Add note for this transfer'
              rows={3}
              className="w-full rounded-lg outline-0 bg-[#0F172A]  border-slate-600 p-3"
            />
          </div>

        </div>

        <hr className="my-6 border-slate-600" />

        <div className="flex justify-end pb-2 gap-4">

        
          <button className="px-5 py-2 !rounded-2xl  border-blue-500 bg-red-800 text-blue-500">
            Cancel
          </button>

          <button className="px-5 py-2 !rounded-2xl border-2 overflow-hidden bg-blue-600 hover:bg-blue-700">
            Transfer
          </button>

        </div>

      </div>




















      {/* <div className=' text-amber-50 flex  '>

          <span>Transfer Details</span>

          <label htmlFor="">From Account</label>
          <input type="" className='outline-1' />
      
          <label htmlFor="">From Account</label>
          <input type="" className='outline-1' />

          <label htmlFor="">From Account</label>
          <input type="" className='outline-1' />

          <label htmlFor="">From Account</label>
          <input type="" className='outline-1' />

          <button >Cancel</button>
          <button type='submit' className=''>Transfer</button>

      </div> */}
    </>
  )
}

export default TransferForm