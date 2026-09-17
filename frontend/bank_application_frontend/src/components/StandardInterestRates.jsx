import React from 'react'
import { Percent, Info } from "lucide-react";


function StandardInterestRates() {

    const rates = [
        { loan: "Mortgage Loan", rate: "4.5% - 5.8% APR" },
        { loan: "Business Loan", rate: "5.2% - 7.5% APR" },
        { loan: "Auto Loan", rate: "3.8% - 6.2% APR" },
        { loan: "Personal Loan", rate: "6.5% - 12.0% APR" },
    ];

    return (
        <>
            <div className="w-70 h-80 max-w-sm rounded-3xl border-1 border-slate-700   bg-slate-800 p-6 text-white">
                <div className="flex  items-center gap-3">
                    <Percent className="w-5 h-5  text-blue-400" />
                    <h5 className="font-bold">Standard Rates</h5>
                </div>

                <div className="mt-2 border-t border-slate-700"></div>

                <div>
                    {rates.map((item, index) => (
                        <div key={index}>
                            <div className="flex items-center justify-between gap-2 mt-2">
                                <span className="text-sm leading-4 text-slate-300">
                                    {item.loan}
                                </span>

                                <span className="text-sm font-semibold">
                                    {item.rate}
                                </span>
                            </div>

                            <div className="mt-2 border-t border-slate-700"></div>
                        </div>
                    ))}

                </div>

                <div className='flex rounded-2xl mt-1 text-slate-500 p-2 gap-2 bg-[#1D2640]'  >
                    <Info />
                    <p className='text-[12px]'>Interest rate options and standard APR ranges depend strictly on personal credit rating scores.</p>

                </div>

            </div>

        </>
    )
}

export default StandardInterestRates