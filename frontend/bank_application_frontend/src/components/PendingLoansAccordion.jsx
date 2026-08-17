// import React from 'react'
// import { ChevronDown } from 'lucide-react';

// function PendingLoansAccordion() {
//     return (
//         <>

//             <div className='bg-[#1D293D] border-2  rounded-2xl flex justify-between p-2'>


//                     <div>
//                 <div className='flex border-2 w-80 gap-2 justify-center items-center'>


//                         <div className='rounded-full w-10 flex bg-[#162556] h-10 items-center justify-center'>
//                             <span className='flex  text-[#50A2FF] font-bold justify-center items-center'>VP</span>
//                         </div>
//                         <div className='flex flex-col  ml-2 text-white'>

//                             <div className='flex  font-bold items-center justify-center gap-2'>
//                                 <span>Vaibhav Pekhale</span>
//                                 <span className='text-[11px] text-[#90A1B9]'>Oct 11,2026</span>
//                             </div>
//                             <div className='flex gap-2 text-[#90A1B9] items-center'>
//                                 <span className='text-[#CAD5E2]' >Loan Type </span>
//                                 <span>
//                                     {/* <div className='rounded-full border-2 w-1 text-shadow-fuchsia-400 h-1 items-center justify-center'></div>  */}
//                                     Loan Idlsal
//                                 </span>
//                             </div>

//                         </div>
//                     </div>
//                 </div>

//                 <div className=' w-80 flex items-center justify-between'>

//                     <div className='flex flex-col ml-2 text-white'>
//                         <p className='text-white'>$45000000</p>
//                         <h6 className='text-[#6f9ddd] '>Requested Principal </h6>
//                     </div>

//                     <div className='flex justify-center items-center gap-2'>
//                         <span className='text-[#90A1B9]  bg-[#0F172B] w-auto rounded-3xl  pl-2 pr-2'>In Review </span>
//                         <ChevronDown className=' text-[#90A1B9] text-sm' />
//                     </div>

//                 </div>


//             </div>

//         </>

//     )
// }

// export default PendingLoansAccordion



import { useState } from "react";
import { ChevronDown } from "lucide-react";

 function PendingLoansAccordion() {
  const [open, setOpen] = useState(false);

  return (
    <div className="w-full max-w-5xl mx-auto">
      <div
        onClick={() => setOpen(!open)}
        className="cursor-pointer rounded-3xl  border-blue-900/40 bg-[#16233d]  px-4  py-4 transition-all duration-300 hover:border-blue-700"
      >
        <div className="flex items-center justify-between">
          {/* Left section */}
          <div className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#162556] text-[#50A2FF] text-sm font-bold ">
              SM
            </div>

            <div>
              <div className="flex items-center gap-3">
                <h5 className="text-sm font-semibold text-white">
                  Srah Mitchell
                </h5>
                <span className="text-sm text-slate-400">Oct 24, 2023</span>
              </div>

              <div className="mt-1 flex items-center gap-2 text-sm text-slate-300">
                <span className="font-medium">Mortgage Loan</span>
                <span className="text-slate-500">•</span>
                <span>ID: #LN-8842</span>
              </div>
            </div>
          </div>

          {/* Right section */}
          <div className="flex items-center gap-4">
            <div className="text-right">
              <div className="text-xl font-bold tracking-tight text-white">
                $450,000.00
              </div>
              <div className="text-[12px] text-slate-400">
                Requested Principal
              </div>
            </div>

            <span className="rounded-full text-[#90A1B9]  bg-[#0F172B] px-2 py-2 text-xs font-semibold uppercase tracking-wide">
              In Review
            </span>

            <ChevronDown
              className={`h-5 w-5 text-slate-400 transition-transform duration-300 ${
                open ? "rotate-180" : ""
              }`}
            />
          </div>
        </div>

        {/* Expandable content */}
        {open && (
          <div className="mt-5 border-t border-slate-700 pt-5 text-slate-300">
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-slate-400">Applicant</p>
                <p>Sarah Mitchell</p>
              </div>
              <div>
                <p className="text-slate-400">Loan Type</p>
                <p>Mortgage Loan</p>
              </div>
              <div>
                <p className=" text-[#90A1B9]  bg-[#0F172B]">Status</p>
                <p>In Review</p>
              </div>
              <div>
                <p className="text-slate-400">Loan ID</p>
                <p>#LN-8842</p>
              </div>
            </div>

            <div className="mt-5 flex gap-3">
              <button className="rounded-xl bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-500">
                Approve
              </button>
              <button className="rounded-xl border border-slate-600 px-4 py-2 text-sm font-medium text-slate-200 hover:bg-slate-800">
                Request Documents
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default PendingLoansAccordion;