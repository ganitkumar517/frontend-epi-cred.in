import Image from 'next/image'
import React from 'react'
import SendIcon from '@mui/icons-material/Send';

const Advantage = () => {
  return (
    <div className='mt-12 '>
      <h2 className='lg:text-2xl   md:text-xl text-base font-bold text-center'>
        Advantages Of Study  <span className='text-gradient'> Loan for Abroad Studies</span>
      </h2>
      <div className="flex flex-col md:gap-6 gap-5  lg:px-20 md:px-12 px-4 mt-6 font-light" >
        {[
          "You can adjust the repayment plan of an education loan based on your financial situation.",
          "A student loan for studying abroad covers multiple expenses like tuition fees and living costs.",
          "Repaying your education loan on time improves your credit score, making it easier to get future loans.",
          "You can focus on your studies and career growth instead of worrying about financial constraints.",
        ].map((text, index) => (
          <div key={index} className="flex items-start justify-start gap-4">
            <SendIcon className="text-[#1F3F77] mt-0.5 w-5 h-5" />
            <p className="md:text-sm text-xs">{text}</p>
          </div>
        ))}
      </div>

    </div>
  )
}

export default Advantage
