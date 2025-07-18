import React from 'react'

const DocumentsGic = () => {

  const cardInfo = [
    {
      title: "Get the Bank’s Wire Transfer Details",
      items: [
        "Bank name and address",
        "SWIFT code (for international transfers)",
        "Account number (where you need to send the funds)",
        "Your unique reference number (if applicable)",
      ],
    },
    {
      title: "Visit Your Indian Bank",
      items: [
        "The transfer is done from your own account (as per SDS guidelines). ",
        "You will also need to pay a processing fee that varies by bank from 500 to 2500. ",
      ],
    },
    {
      title: "Complete the Transfer",
      items: [
        "Use SWIFT mode for international transfers.",
        "Double-check all details to avoid delays. ",
        "Keep the transaction receipt as proof. ",
      ],
    },
    {
      title: "Receive GIC Certificate",
      items: [
        "Once the Canadian bank receives your funds (typically within 3-5 business days), they will issue a GIC certificate, which you’ll use for your study permit application. ",
      ],
    },
  ]

  return (
    <div>
      <h2 className='md:text-xl lg:text-2xl text-base  font-bold text-center mt-12 '>
        Documents Required For
        <span className='text-gradient'> Indian Student For GIC</span>
      </h2>
      <div className='lg:px-20 md:px-10 md:text-sm text-xs px-4 py-6 font-light'>
        <p >To be eligible for a Canadian Guaranteed Investment Certificate, you must fulfil the following requirements: </p>
        <ul className='font-normal mt-6 md:text-sm space-y-4 text-xs'>
          <li>1. University offer letter or acceptance letter</li>
          <li>2. Proof of enrollment or admission</li>
          <li>3. PAN card</li>
          <li>4. A copy of the student’s passport</li>
        </ul>
      </div>
      <div className='flex flex-col justify-center items-center mt-12 px-4'>
        <h2 className='md:text-xl lg:text-2xl text-base  font-bold text-center'>
          How To Transfer Funds To
          <span className='text-gradient'> GIC Account From India?</span>
        </h2>
        <div className='flex flex-row xl:justify-center  gap-8 overflow-x-auto pb-4 scrollbar-thin scrollbar-thumb-gray-400 scrollbar-track-gray-100 min-w-0 w-full mt-12'>
          {cardInfo.map((card, index) => (
            <div key={index} className='flex flex-col justify-start overflow-hidden gap-2 items-center w-[240px] flex-shrink-0     p-5 border border-[#969696] rounded-2xl'>
              <h3 className='md:text-base text-sm font-bold mb-2'>{card.title}</h3>
              <ul className='list-disc pl-3 text-[#505050] md:text-sm  text-xs space-y-1'>
                {card.items.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>

      </div>
    </div>
  )
}

export default DocumentsGic







