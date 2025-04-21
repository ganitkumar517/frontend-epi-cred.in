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
      <h1 className='text-3xl text-[#3A3A3A] py-4 font-bold text-center'>
        Why is a
        <span className='text-gradient'> GIC Account Required?</span>
      </h1>
      <div className='px-20 text-2xl'>
      <p >To be eligible for a Canadian Guaranteed Investment Certificate, you must fulfil the following requirements: </p>
       <ul className='font-bold mt-12 text-2xl'>
     <li>1. University offer letter or acceptance letter</li> 
     <li>2. Proof of enrollment or admission</li> 
     <li>3. PAN card</li> 
     <li>4. A copy of the student’s passport</li> 
       </ul>
      </div>
      <div className='flex flex-col justify-center items-center mt-12'>
      <h1 className='text-3xl text-[#3A3A3A] py-4 font-bold text-center'>
      How To Transfer Funds To  
        <span className='text-gradient'> GIC Account From India?</span>
      </h1>
      <div className='grid grid-cols-1 lg:grid-cols-2 gap-5 mt-6'>
      {cardInfo.map((card, index) => (
        <div key={index} className='w-[90%] max-w-[440px] h-auto p-5 border border-[#969696] rounded-2xl'>
          <p className='text-xl font-bold mb-2'>{card.title}</p>
          <ul className='list-disc list-inside text-[#8D8D8D] text-sm space-y-1'>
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
         
 
 
 
       
       
       
