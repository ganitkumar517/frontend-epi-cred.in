import React from 'react'

const ChooseBlock = () => {
  return (
    <div>
      <div className=' mt-12'>
        <h2 className='md:text-xl lg:text-2xl text-base  py-4 font-bold text-center'>
          How To Choose A
          <span className='text-gradient'> Blocked Account After Finishing My Studies?</span>
        </h2>
        <div className='md:text-sm  text-xs lg:px-20 md:px-10 px-4 font-light '>
          <p className="my-6">Closing a Blocked Account is hassle-free. Some providers close your Blocked Account automatically after you graduate. The entire amount of the Blocked Account is usually paid out by the time.
          </p>
          <p className="my-6">To close the blocked account, the blocking notice must be lifted. This can only be done with the agreement of the account beneficiary (the mission abroad or the foreigners authority).
          </p>
          <p className='font-normal mt-6' >However, if you need to close your Blocked Account early here are the required documents you will need: </p>
          <ul className=' list-inside space-y-5  mt-6 md:text-sm  text-xs'>
            <li><span className='font-normal'>1. locked Account Release Document or Deblock Letter:</span> It is an official document issued by German authorities authorising the closure of your Blocked Account. This is to ensure that your account can be legally closed. </li>
            <li><span className='font-normal'>2. Proof of Bank details for return of funds:</span>  The remainder of funds are transferred to the applicant’s own bank account.</li>
          </ul>
        </div>
      </div>
    </div>
  )
}

export default ChooseBlock
