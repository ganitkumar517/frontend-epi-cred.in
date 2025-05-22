import React from 'react'

const CalculateEmi = () => {
  return (
    <div className="flex flex-col justify-center items-center px-4">
      <h2 className="md:text-3xl text-2xl text-[#3A3A3A] py-4 font-bold text-center mt-10">
      Calculate your payments with <span className="text-gradient">EpiCred’s EMI calculator </span>
      </h2>

      <div className="space-y-4 lg:px-20 md:px-10 lg:text-base text-sm px-4  text-center w-[320px] mxs:w-full  ">
        <p className='text-justify'>
        Before applying for an education loan, students should calculate an estimated amount of their monthly payments. They can simplify their financial planning and can be better prepared
        </p>
        <p className='text-justify'>
        Students can do it easily with the EpiCred EMI Calculator today! Simply enter the desired loan amount, tenure, and expected Education Loan interest rate, and get the estimated amount.  
        </p>
        <p className='text-justify'>
        If you want to manually calculate your EMI you can use the following formula to do so  
        </p>

        <pre className="bg-gray-100 p-3 rounded-md overflow-scroll">
          EMI = [P × R × (1 + R)<sup>n</sup>] / [(1 + R)<sup>n</sup> - 1]
        </pre>

        <ul className="list-disc list-inside text-left">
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

        <p>
          <strong>Example:</strong>
        </p>
        <p className='text-justify'>
        if Rohit takes a loan for the amount of <strong>₹10,00,000 </strong> for a tenure of <strong>120 months</strong> at an annual interest rate of  <strong>13% </strong>his monthly EMI payment would amount to
        </p>
       <p className='text-justify'><strong >EMI = Rs. 46,073</strong></p> 

        <p className='text-justify'>
        With the help of this easy-to-use tool, you can try any combination of loan amount, tenure, and interest rate which helps you assess your financial responsibilities.  
        </p>
      </div>
      
    </div>
  )
}

export default CalculateEmi
