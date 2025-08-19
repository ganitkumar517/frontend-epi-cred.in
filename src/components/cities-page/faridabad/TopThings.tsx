import React from 'react'
import SendIcon from '@mui/icons-material/Send';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

const TopThings = () => {
    return (
        <div className='flex flex-col gap-6 lg:px-20 md:px-10 px-4'>
            <h2 className='md:text-xl lg:text-2xl text-base font-bold text-center'>
                Top Things to Consider When
                <span className='text-gradient'> Applying for an Education Loan in Faridabad</span>
            </h2>
            <p className='md:text-sm text-xs font-light'>Being in a fast-growing city like Faridabad, you will see a lot of banks and NBFCs that are open to offer education loans. That gives you options but also makes things a bit confusing if you are not sure what to look out for. If you understand a few main points and compare your options properly, it will save you a lot of stress and even money later. These are the main things to keep in mind before you apply:</p>
            <div className=''>
                <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6 p-3 '>
                    <div className="grid grid-cols-1   gap-4">
                        {[
                            <div className='flex flex-col gap-3'>
                                <p className='font-bold'>Moratorium Period </p>
                                <p className=''>Many students do not pay attention to this part, but it matters a lot. The moratorium period is the time during which you do not have to start full loan repayment. This often includes your study duration plus 6–12 months after the course ends. Government banks usually give you a full break with no EMI, while NBFCs may charge simple or compound interest during this time. Some lenders offer partial interest payments to ease the pressure later. Always ask about this clearly before signing.</p>
                            </div>,
                            <div className='flex flex-col gap-3'>
                                <p className='font-bold'>Margin Money </p>
                                <p className=''>This is the part of the total cost that you have to arrange from your side. It is usually 10–15% of the total loan amount. For example, if your course costs INR 15 lakhs, you may have to pay INR 1.5–2 lakhs from your savings. NBFCs like Credila or Avanse often fund the full amount, so no margin money is required. If you are someone who is short on funds, this could be a helpful option. </p>
                            </div>,
                            <div className='flex flex-col gap-3'>
                                <p className='font-bold'>Interest Rates </p>
                                <p className=''>It goes without saying that even a 1% difference in interest rate can lead to a large gap in how much you repay over time. Public banks like SBI or Bank of Baroda usually have lower rates, but they also have stricter rules and more paperwork. NBFCs and private lenders offer faster processing and more flexibility, but the rates can be a bit higher. So, it is better that you check if the interest is fixed or floating, and compare at least 2–3 lenders before choosing.</p>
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
