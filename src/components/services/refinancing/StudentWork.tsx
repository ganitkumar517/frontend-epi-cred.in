import React from 'react';


const StudentWork = () => {
    return (
        <div className='flex flex-col justify-center items-center pt-8 px-4'>
            <h2 className='md:text-xl lg:text-2xl text-base  font-bold text-center'>
            How Does Student 
                <span className='text-gradient'> Loan Refinancing Work?</span>
            </h2>
            <div className='py-5 md:px-10 lg:px-20 font-light'>
                <p className='md:text-sm text-xs text-[#3A3A3A] font-bold  text-justify'>Now that you understand what refinancing an education loan, let’s look at an example.</p>
                <p className='md:text-sm text-xs text-[#3A3A3A] py-4 text-justify'>Consider Shreya, who took a ₹8,00,000 education loan for her undergraduate degree at an 11.5% interest rate. Her current EMI is ₹11,500, and the loan was scheduled to be paid off in 8 years. In total, this would amount to ₹11,04,000, including interest.</p>
                <p className='md:text-sm text-xs text-[#3A3A3A] py-4 text-justify'>By refinancing to a new lender offering a 9.5% interest rate, Shreya's EMI decreases to ₹9,600. This means she saves ₹1,900 every month and ₹22,800 annually. In just 3 years, Shreya will save ₹68,400! These savings can also be used to pay down the loan faster</p>
            </div>
        </div>
    );
}

export default StudentWork;
