import React from 'react'
import SendIcon from '@mui/icons-material/Send';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

const TopThings = () => {
    return (
        <div className='flex flex-col gap-6 lg:px-20 md:px-10 px-4'>
            <h2 className='md:text-xl lg:text-2xl text-base font-bold text-center'>
                Top Things to Consider When
                <span className='text-gradient'> Applying for an Education Loan in Suart</span>
            </h2>
            <p className='md:text-sm text-xs font-light'>Now, Surat has plenty of banks and NBFCs that offer education loans. From big names like SBI, ICICI, and Bank of Baroda to NBFCs like Avanse, InCred, and Credila, you will have no shortage of choices. But not all of them are the same, and what works for your friend might not work for you. Please, before you sign any loan agreement, keep these important things in mind.</p>
            <div className=''>
                <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6 p-3 '>
                    <div className="grid grid-cols-1   gap-4">
                        {[
                            <div className='flex flex-col gap-3'>
                                <p className='font-bold'>Processing Time</p>
                                <p className=''>If you have your admission letter and you are running out of time, then processing speed becomes crucial. Public sector banks usually take longer because of more formalities and steps. Private banks and NBFCs, on the other hand, are faster. If your course start date is close, you will want to go with someone who acts quickly. </p>
                            </div>,
                            <div className='flex flex-col gap-3'>
                                <p className='font-bold'>Moratorium Period</p>
                                <p className=''>This is the time break you get before you need to start repaying your loan. Some lenders give you a full break, which means no repayment at all until 6–12 months after your course ends. Others might ask for simple interest or small monthly payments during your study period. Always check this detail carefully. It could affect how much you end up paying later when your EMIs start.</p>
                            </div>,
                            <div className='flex flex-col gap-3'>
                                <p className='font-bold'>Loan Repayment Flexibility</p>
                                <p className=''>Your repayment will depend on what kind of job you get after your degree. Some students land high-paying jobs fast, while others take time to settle in. Lenders that offer flexible repayment plans, like lower EMIs in the beginning or payment holidays in case of emergencies, can give you breathing space. If you think your income may vary or take time to stabilize, go for a lender that allows flexibility.</p>
                            </div>,
                        ].map((text, index) => (
                            <div key={index} className="flex items-start gap-4">
                                <CheckCircleIcon className="text-[#0066FF] md:w-5 md:h-5 w-4 h-4" />
                                <p className="md:text-sm text-xs">{text}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default TopThings
