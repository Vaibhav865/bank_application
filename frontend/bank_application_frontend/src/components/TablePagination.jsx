import React from 'react'
import { ChevronLeft, ChevronRight } from "lucide-react";


function TablePagination() {
    return (
        <>
            <div className="flex justify-between     items-center  border-t border-slate-700 ">
                <div className=" p-3  flex align-middle  justify-between items-center gap-110  ">

                    <p className="text-sm flex h-8  items-center justify-center text-slate-400  p-2 m-2 ">
                        Showing <span className="font-semibold text-white">1 to 8 </span> of
                        <span className="font-semibold text-white"> 8 </span> ledger items
                    </p>


                    <div className="flex items-center  justify-center gap-3 ">
                        <button className="flex h-8   w-8 items-center justify-center border-2   border-slate-700 bg-[#16233d] text-slate-400 transition hover:bg-slate-800 disabled:opacity-50">
                            <ChevronLeft className="h-4  w-4" />
                        </button>

                        <span className="text-sm font-medium text-white">
                            Page 1 of 1
                        </span>

                        <button className="flex h-8 w-8 items-center justify-center rounded-xl border border-slate-700 bg-[#16233d] text-slate-400 transition hover:bg-slate-800 disabled:opacity-50">
                            <ChevronRight className="h-4 w-4" />
                        </button>
                    </div>
                </div>
            </div>

        </>
    )
}

export default TablePagination