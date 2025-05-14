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
          title: "Initiate the Wire Transfer",
          items: [
            "Visit your local bank or use net banking",
            "Provide the bank with the wire transfer details",
            "Ensure correct entry of SWIFT code & reference number",
            "Confirm charges and transfer timeline",
          ],
        },
        {
          title: "Track the Transfer",
          items: [
            "Ask for a receipt or confirmation number",
            "Check with your bank for processing status",
            "Track using reference or SWIFT message ID",
            "Keep proof for future reference",
          ],
        },
        {
          title: "Confirmation from GIC Bank",
          items: [
            "You’ll receive an email once funds are received",
            "Download the GIC certificate from your bank portal",
            "Use this certificate for visa application",
            "Contact support if confirmation is delayed",
          ],
        },
      ]
      
  return (
    <div>
      <h2 className='md:text-3xl mxs:text-2xl text-xl text-[#3A3A3A] py-4 font-bold text-center'>
      Documents Required For 
        <span className='text-gradient'> Indian Student For GIC</span>
      </h2>
      <div className='lg:px-20 md:px-10 lg:text-2xl mxs:text-base text-sm px-4 font-light'>
      <p >To be eligible for a Canadian Guaranteed Investment Certificate, you must fulfil the following requirements: </p>
       <ul className='font-normal mt-12 lg:text-2xl mxs:text-base text-sm'>
     <li>1. University offer letter or acceptance letter</li> 
     <li>2. Proof of enrollment or admission</li> 
     <li>3. PAN card</li> 
     <li>4. A copy of the student’s passport</li> 
       </ul>
      </div>
      <div className='flex flex-col justify-center items-center mt-12 px-4'>
      <h2 className='md:text-3xl mxs:text-2xl text-xl text-[#3A3A3A] py-4 font-bold text-center'>
      How To Transfer Funds To  
        <span className='text-gradient'> GIC Account From India?</span>
      </h2>
      <div className='grid grid-cols-1 lg:grid-cols-2 gap-5 mt-6'>
      {cardInfo.map((card, index) => (
        <div key={index} className='md:w-[90%] w-full max-w-[440px] h-auto p-5 border border-[#969696] rounded-2xl'>
          <h3 className='md:text-xl text-base font-bold mb-2'>{card.title}</h3>
          <ul className='list-disc list-inside text-[#8D8D8D] md:text-sm  text-xs space-y-1'>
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
         
 
 
 
       
       
       
