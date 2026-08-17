import React from 'react'

import TransferLimit from '../../components/TransferLimit'
import Beneficiaries from '../../components/Beneficiaries'
import TransferForm from '../../components/TransferForm'

function TransferMoney() {
    return (
        <>
            {/* <div className='mt-2 '>

                <div className='border-2'>

                    <h1 className="text-8xl font-bold  text-amber-50 ">
                        Transfer Money
                    </h1>

                    <p className="text-gray-400 mb-6">
                        Send funds securely to internal or external accounts.
                    </p>
                </div>

                <div className="grid grid-cols-12 gap-6">

                    <div className="col-span-8">
                        <TransferForm />
                    </div>

                    <div className="col-span-4 space-y-6">
                        <Beneficiaries />
                        <TransferLimit />
                    </div>

                </div>

            </div> */}

                    <div className=" w-[60%] h-[60%] justify-center items-center mx-auto mt-10">
                        <TransferForm />
                    </div>


        </>

    )
}

export default TransferMoney