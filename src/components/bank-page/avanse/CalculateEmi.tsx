import React from 'react'

const CalculateEmi = () => {
  return (
    <div className="flex flex-col justify-center items-center lg:px-20 md:px-10 px-4 ">
      <h2 className="md:text-xl lg:text-2xl text-base font-bold text-center mt-16">
        Calculate your payments with <span className="text-gradient">EpiCred’s EMI calculator </span>
      </h2>

      <div className="space-y-4  md:text-sm text-xs   text-center w-[320px] mxs:w-full font-light px-4 ">
        <p className='text-justify py-6'>
          Before applying for an education loan, students should calculate an estimated amount of their monthly payments. They can simplify their financial planning and can be better prepared
        </p>
        <p className='text-justify'>
          Students can do it easily with the EpiCred EMI Calculator today! Simply enter the desired loan amount, tenure, and expected Education Loan interest rate, and get the estimated amount.
        </p>
        <p className='text-justify'>
          If you want to manually calculate your EMI you can use the following formula to do so
        </p>
        <ul className="text-left">
          <li className="text-center">
            <strong className='font-bold text-lg'>EMI = [P × R × (1 + R)<sup>n</sup>] / [(1 + R)<sup>n</sup> - 1]</strong>
          </li>
          <li>
            <strong>P</strong> = The principal amount
          </li>
          <li>
            <strong>R</strong> = The rate of interest
          </li>
          <li>
            <strong>n</strong> = The tenure
          </li>
        </ul>


        <p className='text-justify'>
          For example ,if Rohit takes a loan for the amount of <strong>₹10,00,000 </strong> for a tenure of <strong>120 months</strong> at an annual interest rate of  <strong>13% </strong>his monthly EMI payment would amount to
        </p>
        <p className='text-justify'><strong >EMI =  ₹14,931.</strong></p>

        <p className='text-justify'>
          With the help of this easy-to-use tool, you can try any combination of loan amount, tenure, and interest rate which helps you assess your financial responsibilities.
        </p>
      </div>

    </div>
  )
}

export default CalculateEmi
