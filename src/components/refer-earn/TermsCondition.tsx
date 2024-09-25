import React from 'react'

const TermsAndConditions = () => {
  return (
    <div className='flex flex-col justify-center items-center mt-20'>
      <h1 className='text-4xl font-bold text-[#02347D]'>Terms and Conditions</h1>
      <div className='flex flex-col  lg:mx-28 px-10'>
        <ul className=" list-disc space-y-4 text-gray-800 mt-10 text-justify">
          <li className='list-inside list-none '></li>
          <li >
            You may use your unique referral link to refer another person (Referred Person) to Epicred.
          </li>
          <li >
            <strong>Successful Referral:</strong> Referrer will be eligible to earn the referral benefits only if your referred person uses the referrer’s referral link while signing up for the loan eligibility and uses the same account for the education loan sanction and disbursal.
            <br />
            <strong>Note:</strong> If the email ID or mobile number used by the referee for the registration with referral link matches with any Epicred’s registered user, then that referral would not be considered successful.
          </li>
          <li>
            This referral reward will be deposited into the bank account, the details of which should be filled by the referrer in the referral section on the Epicred’s Dashboard after user login. The referrer will also need to upload a PAN card copy of the account holder. As per government guidelines, any rewards amount exceeding INR 15,000/- in a financial year would attract 5% TDS on the total reward amount in the financial year. This amount can be claimed during ITR filing.
          </li>
          <li>
            Referrer will be able to see the status of all the referred friends who signed up with the referral link for loan eligibility.
          </li>
          <li>
            The offer may not be combined with any other offer.
          </li>
          <li>
            <strong>Referral benefits:</strong> You as a referrer will get Rs. 2,000 on every successful referral. The referrer will get an additional Rs. 5,000 on every 5th successful referral.
          </li>
          <li>
            In case of any fraudulent activity by the customer, including but not limited to misusing the referral link with any form of mass advertisement aliasing, or violating these Terms & Conditions and the Policies and rules as envisaged on the Epicred website, Epicred reserves the right to withdraw/change the prize accruable to the customer at its sole discretion.
          </li>
          <li>
            Epicred reserves the right to change the offer terms or terminate the offer at any time without notice.
          </li>
          <li>
            For any issues, please reach out to: <a href="mailto:info@epicred.in" className="text-blue-600 underline">info@epicred.in</a>
          </li>
          <li>
            These terms and conditions are effective as on 23 Aug, 2024.
          </li>
        </ul>

      </div>
    </div>
  )
}

export default TermsAndConditions
