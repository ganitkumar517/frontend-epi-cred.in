import React from 'react'
import {
  Table, TableBody, TableCell, TableContainer,
  TableHead, TableRow, Paper
} from '@mui/material';

const ComparisonLoan = () => {

    const tableData = [
        {
          bank: 'Loan Amount',
          amount: 'Typically higher, ranging from ₹7.5 lakh to ₹150 lakh or more, depending on the bank and course.  ',
          rate: 'Generally lower, up to ₹7.5 lakh for public banks and up to ₹40 lakh for private banks. ',
        },
        {
          bank: 'Interest Rates',
          amount: 'Usually lower due to reduced risk for lenders; rates can vary based on collateral value.	',
          rate: 'Higher interest rates, typically between 10-18%, depending on the lender.',
        },
        {
          bank: 'Eligibility Criteria',
          amount: 'Requires tangible assets such as property, fixed deposits, or other securities as collateral.',
          rate: 'No collateral required; eligibility based on academic performance and admission to recognized institutions. ',
        },
        {
          bank: 'Processing Fees',
          amount: 'May have lower or no processing fees in some cases.',
          rate: 'Public sector banks often do not charge processing fees; private banks may charge up to 1%.',
        },
        {
          bank: 'Repayment Periods',
          amount: 'Longer repayment tenure, often up to 15 years or more, depending on the loan amount and terms.',
          rate: 'Similar repayment period, usually up to 10-15 years, starting after a moratorium period.',
        },
        {
            bank: 'Security Requirements',
            amount: 'Requires full collateral coverage, which must be in the name of the borrower or co-borrower.',
            rate: 'No security required; however, some banks may ask for a personal guarantee from parents or guardians. ',
          },
          {
            bank: 'Loan Disbursement',
            amount: 'Disbursement may be staggered based on course requirements and collateral evaluation. ',
            rate: 'Typically disbursed in full or in installments based on tuition fee requirements without collateral checks. ',
          },
          {
            bank: 'Documentation Required',
            amount: 'Extensive documentation including proof of ownership for collateral and valuation reports.',
            rate: 'Minimal documentation required; mainly academic records, admission proof, and family income proof. ',
          }
      ];

  return (
    <div className='flex flex-col justify-center items-center gap-8 mt-10'>
      <h2 className='md:text-xl lg:text-2xl text-base text-[#3A3A3A] py-4 font-bold text-center'>
      Comparison Between 
        <span className='text-gradient'> Secured And Unsecured Education Loans</span>
      </h2>
      <p className='md:text-sm text-xs py-8 px-4 md:px-12 lg:px-20  font-light'>Let's see what the main differences are between these two categories through the table below: </p>
      <div className="overflow-auto w-full px-4 lg:px-20">
                <TableContainer component={Paper}>
                  <Table 
                    sx={{ 
                      minWidth: 650,
                      borderCollapse: 'collapse',
                      '& th, & td': {
                        border: '1px solid #000'
                      }
                    }} 
                    aria-label="loan comparison table"
                  >
                    <TableHead>
                      <TableRow sx={{ backgroundColor: '#640075' }}>
                        {['Feature', 'Collateral Education Loan', 'Collateral - Free Education Loan'].map(
                          (header, index) => (
                            <TableCell 
                              key={index} 
                              sx={{ 
                                color: '#fff', 
                                fontWeight: 'bold',
                                border: '1px solid #000'
                              }}
                              className='w-1/3'
                            >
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
                          sx={{ 
                            backgroundColor: index % 2 === 0 ? '#FFFFFF' : '#EFE5FF',
                            '& td': {
                              border: '1px solid #000'
                            }
                          }}
                        >
                          <TableCell sx={{ fontWeight: 'bold' }}>{row.bank}</TableCell>
                          <TableCell>{row.amount}</TableCell>
                          <TableCell>{row.rate}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </TableContainer>
              </div>
    </div>
  )
}

export default ComparisonLoan
