import { Description } from '@mui/icons-material'
import Image from 'next/image'
import React from 'react'
import LowerInterestRates from '../../../../public/services/lower-interest-rates.svg'
import FiberManualRecordIcon from '@mui/icons-material/FiberManualRecord';
import BetterLoanOffer from '../../../../public/services/better-loan-offer.svg'
import TopUpLoan from '../../../../public/services/top-up-loan.svg'
import TaxBenefits from '../../../../public/services/tax-benefits.svg'
import CustomerService from '../../../../public/services/customer-sevice.svg'
import FinancialPlanning from '../../../../public/services/financial-planning.svg'

export default function BalanceTransfer() {
  const data = [
    {
      title: '1. Lower Interest Rates',
      Description: 'One of the biggest reasons to consider a balance transfer is the potential for lower interest rates.',
      DescriptionList: [{ title: 'Save Money Over Time: ', description: 'A lower interest rate means you’ll pay less money in interest over the life of the loan. This can significantly reduce your total repayment amount.' },
      { title: 'Improved Monthly Payments: ', description: ' A lower interest rate can also lead to smaller monthly payments, making it easier to manage your budget.' }
      ],
      Image: LowerInterestRates,
    },
    {
      title: '2. Better Loan Features',
      Description: 'Different banks offer different loan features. By transferring your loan, you may gain access to better terms.',
      DescriptionList: [{ title: 'Flexible Repayment Options: ', description: 'Some banks provide more flexible repayment schedules, allowing you to choose a plan that suits your financial situation.' },
      ],
      Image: BetterLoanOffer,
    },
    {
      title: '3. Top-Up Loans',
      Description: 'When you transfer your education loan, you might have the option to request additional funds.',
      DescriptionList: [{ title: 'Financial Flexibility: ', description: 'If you need more money for further education or other expenses, a top-up loan can be helpful' },
      { title: 'Simplified Management: ', description: '  You can manage both your original loan and the additional funds under one lender, simplifying your finances.' }
      ],
      Image: TopUpLoan,
    },
    {
      title: '4. Tax Benefits',
      Description: 'Transferring your loan to a private bank can help you access important tax benefits.',
      DescriptionList: [{ title: 'Eligibility for Section 80E: ', description: 'Loans from many NBFCs don’t qualify for tax deductions under Section 80E of the Income Tax Act. By transferring to a private bank, you may be able to claim this deduction, which can lower your taxable income.' },
      ],
      Image: TaxBenefits,
    },
    {
      title: '5. Improved Customer Service',
      Description: 'Switching to a new lender may provide you with a better customer experience.',
      DescriptionList: [{ title: 'Dedicated Support: ', description: 'Some banks offer personalized customer service, making it easier to resolve any issues or queries.' },
      { title: 'Online Management:', description: 'Many lenders now provide online portals or apps for easier management of your loan, including payment tracking and statements.' }
      ],
      Image: CustomerService,
    },
    {
      title: '6. Enhanced Financial Planning',
      Description: 'Transferring your loan can provide better opportunities for financial planning.',
      DescriptionList: [{ title: 'Clearer Financial Goals: ', description: ' With lower payments and better interest rates, you can plan your budget more effectively and you can allocate more towards savings or investments' },
      ],
      Image: FinancialPlanning,
    },
  ]
  return (
    <div className='pb-20 flex flex-col gap-10'>
      {data.map((ele, index) => (
        <div key={index} className='p-8 mx-4 md:mx-8 lg:mx-36 rounded-2xl border' style={{ boxShadow: '0px 4px 32px 0px #D5E3FA' }}>
          <div className='text-[#3A3A3A] flex flex-col-reverse lg:flex-row items-center lg:items-start justify-between gap-8 lg:gap-16'>
            <div className='flex flex-col gap-4 lg:gap-8 w-full'>
              <div>
                <p className='font-bold text-lg lg:text-xl'>{ele.title}</p>
                <p className='text-sm lg:text-base'>{ele.Description}</p>
              </div>
              <div className='flex flex-col lg:flex-row gap-2 lg:gap-4'>
                {ele.DescriptionList.map((item, i) => (
                  <div key={i} className='flex items-start gap-2'>
                    <FiberManualRecordIcon className='!text-sm lg:!text-base mt-1 lg:mt-2' />
                    <div>
                      <span className='font-bold text-sm lg:text-base'>{item.title}</span>{item.description}
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className='w-24 h-24 lg:w-52 lg:h-52 flex-shrink-0'>
              <Image src={ele.Image} width={130} height={130} alt='card-image' className='object-contain' />
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}
