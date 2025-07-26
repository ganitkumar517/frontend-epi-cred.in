import React from 'react'
import {
  Table, TableBody, TableCell, TableContainer,
  TableHead, TableRow, Paper
} from '@mui/material';
import SendIcon from '@mui/icons-material/Send';


const RateBreakdown = () => {

  const tableData = [
    {
      bank: 'Education Loan Abroad',
      amount: '10% – 14% (typical)',
      rate: 'Depends on course, country, co-applicant profile, and collateral',
    },
    {
      bank: 'Education Loan in India',
      amount: '9.5% – 13.5% (typical)',
      rate: 'Varies based on institution, academic profile, and collateral',
    },
  ];

  return (
    <div className='flex flex-col justify-center items-center lg:px-20 md:px-10 px-4  mt-12'>
      <h2 className='md:text-xl lg:text-2xl text-base  py-4 font-bold text-center'>

        <span className='text-gradient'>  InCred Finance Education Loan:</span> Interest Rate Breakdown
      </h2>
      <p className=' text-justify py-6 md:text-sm text-xs  font-light'>
        When financing your higher education, it is important to know the interest rate. InCred Finance provides education loans at competitive interest rates.
        InCred’s education loan interest rates start from 10.75%. This will change depending on various factors and thus can go upwards. Factors like whether you are taking a secured or unsecured loan, and your academic profile matter a lot. Plus, your target university and the chosen destination are also major factors.
      </p>
      <div className="overflow-auto w-full  max-w-[1280px]">
        <TableContainer component={Paper} className='!rounded-none'>
          <Table sx={{ minWidth: 650 }} aria-label="loan comparison table">
            <TableHead>
              <TableRow sx={{ backgroundColor: '#640075' }}>
                {['Loan Type', 'Interest Rates for India', 'Notes '].map(
                  (header, index) => (
                    <TableCell key={index} sx={{ color: '#fff', fontWeight: 'bold', border: '1px solid black' }} className='w-1/3  text-[12px] sm:text-[14px]'>
                      {header}
                    </TableCell>
                  )
                )}
              </TableRow>
            </TableHead>
            <TableBody>
              {tableData.map((row, index) => (
                <TableRow
                  key={index}
                  sx={{ backgroundColor: index % 2 === 0 ? '#FFFFFF' : '#EFE5FF' }}
                >
                  <TableCell sx={{ fontWeight: 'bold', border: '1px solid black' }} className='text-[12px] sm:text-[14px]'>{row.bank}</TableCell>
                  <TableCell sx={{ border: '1px solid black' }} className='text-[12px] sm:text-[14px]'>{row.amount}</TableCell>
                  <TableCell sx={{ border: '1px solid black' }} className='text-[12px] sm:text-[14px]'>{row.rate}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </div>
      <div className="flex flex-col   mt-12">
        <p className='md:text-sm text-xs font-light text-justify py-6'>If you take secured loans, it will generally come with lower interest rates unlike unsecured ones. But the main highlight of InCred’s is that it follows a flexible approach. So, even if you do not meet certain pre-defined criteria, they offer you customized loans as well. But interest rates for this customized plan are not fix and may vary on different factors like:</p>

        <div className="grid grid-cols-1  md:gap-6 gap-5 font-medium ">
          {[
            "Your academic profile ",
            "Ranking of the university where you want to study ",
            "Your choice of country and the course ",
            "Repayment capacity of the co-borrower provided by you ",
            "Employment prospects post-course completion ",
          ].map((text, index) => (
            <div key={index} className="flex items-start justify-start gap-4">
              <SendIcon className="text-[#1F3F77] mt-0.5 w-5 h-5" />
              <p className="md:text-sm text-xs">{text}</p>
            </div>
          ))}
        </div>
        <p className='md:text-sm text-xs font-light text-justify py-3'>Need help getting an InCred Education Loan? Contact us today for expert guidance and a hassle-free loan process</p>
        <a href='#form' className='mx-auto'>
          <button
            className="shin bg-custom-effect p-2 w-full lg:w-[180px] rounded-lg text-white font-bold hover:scale-105 transition-custom mx-auto mt-4"
          >
            Talk To our Expert
          </button>
        </a>
      </div>
    </div>
  )
}

export default RateBreakdown
