import Image from 'next/image'
import React from 'react'
import SendIcon from '@mui/icons-material/Send';

const Advantage = () => {
  return (
    <div className='mt-16'>
            <h2 className='lg:text-2xl   md:text-xl text-base font-bold text-center'>
            Advantages Of Study  <span className='text-gradient'> Loan for Abroad Studies</span>
      </h2>
      <div className="flex flex-col gap-10  lg:px-20 md:px-12 px-4 mt-10 font-light" >
  {[
    "You can adjust the repayment plan of an education loan based on your financial situation.",
    "A student loan for studying abroad covers multiple expenses like tuition fees and living costs.",
    "Repaying your education loan on time improves your credit score, making it easier to get future loans.",
    "You can focus on your studies and career growth instead of worrying about financial constraints.",
  ].map((text, index) => (
    <div key={index} className="flex items-center gap-4">
      <SendIcon className="text-[#1F3F77] mt-1" />
      <p className="md:text-sm text-xs">{text}</p>
    </div>
  ))}
</div>

    </div>
  )
}

export default Advantage
