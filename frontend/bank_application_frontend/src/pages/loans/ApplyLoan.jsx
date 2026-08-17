import React from 'react'
import LoanRequestForm from '../../components/LoanRequestForm'
import RequiredDocuments from '../../components/RequiredDocuments'
import StandardInterestRates from '../../components/StandardInterestRates'

function ApplyLoan() {
  return (

    <div className=' '>
      <div className='flex flex-col gap-2 mb-4 text-white'>

        <h1>Apply for a Loan</h1>
        <span className='text-slate-400'>Fill out the application form with your details to request a new loan.</span>
      </div>

      <div className='flex '>


        <LoanRequestForm />
        <div className='ml-4 flex flex-col gap-4'>
          <RequiredDocuments />
          <StandardInterestRates />
        </div>
      </div>


    </div>

  )
}

export default ApplyLoan