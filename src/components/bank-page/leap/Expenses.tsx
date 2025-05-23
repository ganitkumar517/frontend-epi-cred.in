import React from 'react'
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

const Expenses = () => {
    return (
        <div>
            <h2 className='md:text-xl lg:text-2xl text-base text-[#3A3A3A] py-4 font-bold text-center mt-16'>
                What Expenses Are Covered by
                <span className='text-gradient'> Leap Finance Education Loans?</span> 
            </h2>
            <p className='text-[#3A3A3A] text-justify  md:text-sm text-xs lg:px-20 md:px-10 px-4 font-light py-9'>
                Leap Finance education loans cover a comprehensive range of expenses related to studying abroad, including:
            </p>
            <div className='lg:px-20 md:px-10 px-4'>
            <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl p-6  '>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
    {[
      "Tuition fees for the course.",
      "Living expenses during the course duration.",
      "Travel and transportation costs related to the journey to study abroad.",
      "Costs of uniforms, books, and other miscellaneous academic expenses.",
      "Accommodation or hostel expenses. ",
      "Any deposits required by the institute, such as caution deposits or refundable building funds.",
    ].map((text, index) => (
      <div key={index} className="flex items-center gap-4">
        <CheckCircleIcon className="text-[#0066FF] mt-1" />
        <p className="md:text-sm text-xs">{text}</p>
      </div>
    ))}
  </div> 
            </div>
            </div>

            <p className='text-[#3A3A3A] text-justify  md:text-sm text-xs lg:px-20 md:px-10 px-4 font-light py-9'>These loans are meant to fund nearly all your education and living costs, and they give you full coverage without requiring you to use collateral in most situations. The money is usually sent to the school or university to cater to these costs.</p>
        </div>
    )
}

export default Expenses
 