import React from 'react'

const Documents = () => {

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
    <div className='px-4'>
      <h1 className='md:text-3xl mxs:text-2xl text-xl text-[#3A3A3A] py-4 font-bold text-center'>
      Documents Required For  
        <span className='text-gradient'> Forex Card For Student</span>
      </h1>
      <div className='lg:text-xl mxs:text-base text-sm lg:px-20 md:px-10 px-4'>
      <p >Below is the list of the documents you will require in order to get a Forex card:</p>
       <ul className='list-disc space-y-5 mt-12 md:text-xl mxs:text-base text-sm'>
     <li>Admission Letter from a foreign university (for student cards)</li> 
     <li>Air Ticket Copy (some banks may ask for it)</li> 
     <li>Passport (first and last page)</li> 
     <li>Student Visa</li> 
     <li>PAN Card</li> 
     <li>Aadhaar Card or any other valid address proof</li> 
       </ul>
      </div>
      <div className='flex flex-col justify-center items-center mt-12 lg:px-20 md:px-10 px-4'>
      <h1 className='md:text-3xl mxs:text-2xl text-xl text-[#3A3A3A] py-4 font-bold text-center'>
      How To Use 
        <span className='text-gradient'>Forex Card?</span>
      </h1>
        <p className='text-justify lg:text-xl mxs:text-base text-sm '>The answer is simple. See, a Forex card functions just like credit card. It is just that it has got some extra features like you can use it for foreign currency. What more? You can withdraw money from ATMs as well. So, whenever you need cash just use it. 
        But here is a thing: do not overuse it. Watch your expenses because if you overspend and fail to repay the money withing the time given by the bank, that will drastically impact your CIBIL score. Remember, Forex Card is for your help not to upgrade your lifestyle. </p>

      </div>
    </div>
  )
}

export default Documents
        
       
       
       
