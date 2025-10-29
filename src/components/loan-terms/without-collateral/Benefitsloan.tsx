import React from 'react'
import SendIcon from '@mui/icons-material/Send';

const Benefitsloan = () => {
    return (
        <div className='flex flex-col gap-6 lg:px-20 md:px-10 px-4'>
            <h2 className='md:text-xl lg:text-2xl text-base font-bold text-center'>
                Benefits of Education Loans   <span className='text-gradient'>without collateral</span>
            </h2>
            <p className='md:text-sm text-xs font-light '>There are a lot of benefits to getting an education loan without collateral, like no asset pledge required It’s also a practical option for middle-class families who may not have assets to pledge. Here is the list of benefits in the below list: </p>
            <div className="grid grid-cols-1  gap-6">
                {[
                    <p><strong className='text-blue-400'>Full Coverage:</strong>  The education loan without collateral option that covers not only the tuition fees but also other expenses as well, such as living, study materials, and travel expenses. So, this can be very helpful for the students who cannot afford these expenses themselves.   </p>,
                    <p><strong className='text-blue-400'>Benefits in Taxes:</strong> Students who avail themselves of education loans are entitled to tax relief under the Income Tax Act. This decreases the cost of the loan and facilitates repayment for the student.   </p>,
                    <p><strong className='text-blue-400'>No asset pledge or mortgage required:</strong>  One of the best benefits of this loan is to get a loan without any collateral, so this is one of the top priorities for middle-class students.  </p>,
                    <p><strong className='text-blue-400'>Quick loan approval and disbursement:</strong>  Banks, NBFCs, and other kinds of lenders easily process this loan approval and disbursement, since it falls under Priority Sector Lending (PSL).</p>,
                    <p><strong className='text-blue-400'>Affordable Interest Rates:</strong> Education loans without collateral in India tend to have lower interest rates compared to other loans, so they're a great deal cheaper for students and their families.   </p>
                ].map((text, index) => (
                    <div key={index} className="flex items-start justify-start gap-4 ">
                        <SendIcon className="text-[#1F3F77]  mt-0.5 w-4 h-4" />
                        <p className="md:text-sm text-xs">{text}</p>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default Benefitsloan
