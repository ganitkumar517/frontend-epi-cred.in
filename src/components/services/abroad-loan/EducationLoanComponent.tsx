import React from 'react';
import { styled } from '@mui/material/styles';
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TableRowProps,
  Paper,
  Typography,
} from '@mui/material';

// Define custom props for StyledTableRow to include index
interface StyledTableRowProps extends TableRowProps {
  index: number;
}

// Styled components for headers
const H2 = styled(Typography)(({ theme }) => ({
  color: '#4479CE',
  fontSize: '16px',
  fontWeight: 'bold',
  marginTop: theme.spacing(4),
  marginBottom: theme.spacing(2),
  [theme.breakpoints.up('md')]: {
    fontSize: '1.5rem',
  },
}));

const H3 = styled(Typography)(({ theme }) => ({
  color: '#4479CE',
  fontSize: '14px',
  fontWeight: 'bold',
  marginTop: theme.spacing(2),
  marginBottom: theme.spacing(1),
  [theme.breakpoints.up('md')]: {
    fontSize: '1.25rem', // 20px
  },
}));

const H4 = styled(Typography)(({ theme }) => ({
  color: '#4479CE',
  fontSize: '16px',
  fontWeight: 'bold',
  marginTop: theme.spacing(1),
  marginBottom: theme.spacing(1),
  [theme.breakpoints.up('md')]: {
    fontSize: '1.5rem',
  },
}));

// Styled TableCell for header
const StyledTableCell = styled(TableCell)(({ theme }) => ({
  backgroundColor: '#640075',
  color: theme.palette.common.white,
  fontWeight: 'bold',
}));

// Styled TableRow for alternating colors
const StyledTableRow = styled(TableRow)<StyledTableRowProps>(({ index }) => ({
  backgroundColor: index % 2 === 0 ? '#FFFFFF' : '#EFE5FF',
}));

const EducationLoanComponent = () => {
  // Data for Loan Schemes table
  const loanSchemes = [
    { bank: 'State Bank of India', scheme: 'SBI Global Ed-Vantage Scheme', tenure: 'Up to 15 years' },
    { bank: 'Punjab National Bank', scheme: 'PNB Udaan', tenure: 'Up to 15 years' },
    { bank: 'Bank of Baroda', scheme: 'Baroda Scholar', tenure: 'Up to 15 years' },
    { bank: 'HDFC Bank', scheme: 'HDFC Credila Education Loan', tenure: 'Up to 15 years' },
    { bank: 'ICICI Bank', scheme: 'Education Loan', tenure: 'Up to 15 years' },
    { bank: 'Union Bank of India', scheme: 'Union Education Premier Abroad', tenure: 'Up to 15 years after moratorium period' },
    { bank: 'Indian Overseas Bank', scheme: 'Vidyajyothi', tenure: 'Course period + 1 year' },
    { bank: 'Bank of India', scheme: 'Star Education Loan', tenure: 'Flexible' },
  ];

  // Data for Secured vs Unsecured table
  const securedVsUnsecured = [
    {
      secured: 'Most of the secured loans do not have any borrowing limit. But, yes, the loan amount depends on the equity in your property and your financial capacity.',
      unsecured: 'The process of getting an unsecured education loan is quite quick because these loans do not require any collateral. You can skip the extra time that is consumed in the process of asset valuation and verification.',
    },
    {
      secured: 'Secured loans are low-risk loans and this is why these loans have a lower rate of interest as compared to unsecured study abroad loans.',
      unsecured: 'An unsecured study-abroad loan gives you more freedom because you can use the funds available more flexibly. In simple words, unlike some secured loans, unsecured loans usually cover a wide range of educational expenses.',
    },
    {
      secured: 'Secured loans offer a longer repayment period. As a result, it becomes easier to manage the finances.',
      unsecured: 'A big drawback of unsecured loans is that they basically have a higher rate of interest as compared to secured educational loans.',
    },
    {
      secured: 'If you have taken a secured loan, you wont have to start repaying it during your course of study.',
      unsecured: 'An unsecured loan does not require any collateral, so even if you default you wont lose your assets.',
    },
  ];

  // Data for Interest Rates table
  const interestRates = [
    { lender: 'Axis Bank', rate: '10.85%' },
    { lender: 'SBI', rate: '10.15% (male) and 09.65% (female)' },
    { lender: 'Credila', rate: '12.75%' },
    { lender: 'Prodigy', rate: '10.5%' },
    { lender: 'PNB', rate: '10.50% (male) and 10.00% (female)' },
    { lender: 'Avanse', rate: '12.75%' },
  ];

  // Data for Requirements table
  const requirements = [
    { requirement: 'Academic Qualifications', description: 'You must hold a degree from a recognized institution ' },
    { requirement: 'Nationality', description: 'The applicant must be an Indian citizen' },
    { requirement: 'Co-borrower Requirements', description: 'If you are applying for unsecured loans, you will need a co-applicant with a strong financial background' },
    { requirement: 'Admission', description: 'Admission letter from the foreign institution' },
    { requirement: 'Course Relevance', description: 'The chosen course should preferably be career-oriented, such as technical or professional programs (e.g., engineering, medicine, management)' },
    { requirement: 'Age Limit', description: 'Most banks require applicants to be between 16 and 35 years old. Some institutions may have a minimum age requirement of 18 years' },
  ];

  return (
    <div className=" p-2 w-full lg:px-8">
      <h2 className='text-[#4479CE] lg:text-2xl md:text-xl text-base font-bold'>Loan Schemes and lenders </h2>
      <H3 variant="h3">Loan Schemes Offered by Indian Banks for Studying Abroad</H3>
      <p className='md:text-sm text-xs py-4'>
        Here is a list of the Indian Banks and the study abroad loan schemes offered by them:
      </p>
      <div className='overflow-auto max-w-[1280px]'>
        <TableContainer component={Paper} className='!rounded-none'>
          <Table sx={{ minWidth: 650, border: '1px solid black' }}>
            <TableHead>
              <TableRow>
                <StyledTableCell sx={{ border: '1px solid black' }} className='md:text-sm text-xs'>Bank</StyledTableCell>
                <StyledTableCell sx={{ border: '1px solid black' }} className='md:text-sm text-xs'>Loan Scheme</StyledTableCell>
                <StyledTableCell sx={{ border: '1px solid black' }} className='md:text-sm text-xs'>Repayment Tenure</StyledTableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {loanSchemes.map((row, index) => (
                <StyledTableRow key={row.bank} index={index}>
                  <TableCell sx={{ border: '1px solid black' }} className='md:text-sm text-xs font-bold'>{row.bank}</TableCell>
                  <TableCell sx={{ border: '1px solid black' }} className='md:text-sm text-xs'>{row.scheme}</TableCell>
                  <TableCell sx={{ border: '1px solid black' }} className='md:text-sm text-xs'>{row.tenure}</TableCell>
                </StyledTableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>

      </div>
      <div className='pt-8'>
        <H2 variant="h2">Expenses Covered by a Study Abroad Loan</H2>
        <p className='md:text-sm text-xs pt-3 text-justify'>
          Before you apply for a specific loan to study abroad, it is necessary to check for the expenses it covers. Now, different lenders and loan types have their own list of expenses covered. While you apply for a loan to study abroad, you should consider the below-listed aspects and choose the one that would be feasible for you.
        </p>
      </div>
      <div className='pt-5'>
        <H3 variant="h3">Tuition Fees</H3>
        <p className='md:text-sm text-xs pt-3 text-justify'>
          Your tuition fees are the primary component of your study abroad loan and this is covered by every lender. But remember that most of the lenders will disburse this amount directly to the educational institution where you are going to study.
        </p>
      </div>
      <div className='pt-5'>
        <H3 variant="h3">Living Expenses</H3>
        <p className='md:text-sm text-xs pt-3 text-justify'>
          Make sure that your loan for study abroad covers your living expenses and will include your accommodation, food, transport, and even daily expenses. Different lenders have varying policies regarding what living expenses they cover. So, it is advisable to go through this list very carefully.
        </p>
      </div>
      <div className='pt-5'>
        <H3 variant="h3">Health Insurance</H3>
        <p className='md:text-sm text-xs pt-3 text-justify'>
          Health insurance is another major aspect of your study abroad dream and it is mandatory for education abroad. However, these costs are usually covered by private banks. So, plan accordingly if you already do not have health insurance.
        </p>
      </div>
      <div className='pt-5'>
        <H3 variant="h3">Visa Fees</H3>
        <p className='md:text-sm text-xs pt-3 text-justify'>
          The visa fees are not covered by all the lenders, only a few of the NBFCs provide this facility. Hence, if you are not taking your study abroad loan through an NBFC, you will have to arrange it yourself.
        </p>
      </div>

      <div className='pt-5'>
        <H2 variant="h2">What Important Terms Do You Need to Remember While Taking an Abroad Education Loan?</H2>
        <p className='md:text-sm text-xs pt-2'>
          When you start looking for a loan to fund your studies abroad, there are certain terms that you should be aware of so that you can get the best loan according to your needs. Here is a list of the things you should keep in mind when you compare different study-abroad loan options:
        </p>
        <p className='md:text-sm text-xs pt-2 '>
          <strong>1.Principal Amount:</strong> This is the actual amount of money borrowed from the lender.
        </p>
        <p className='md:text-sm text-xs pt-2'>
          <strong>2.Interest Amount:</strong> This pertains to the expense attached to a loan calculated according to the main sum plus the interest. Most of the time, the interest will not add up until the repayment window opens.
        </p>
        <p className='md:text-sm text-xs pt-2'>
          <strong>3.Rate of Interest:</strong> The interest rate can be either fixed or floating
        </p>
        <li className='md:text-sm text-xs pt-1  list-disc'>
          <strong>Fixed ROI:</strong> The interest rate remains constant throughout the loan tenure.
        </li>
        <li className='md:text-sm text-xs  list-disc'>
          <strong>Floating ROI:</strong> Here, the interest rate fluctuates based on market conditions and it ultimately affects your monthly payments
        </li>
        <p className='md:text-sm text-xs pt-2 '>
          <strong>4.Moratorium Period:</strong> This is a period of time when you can take advantage of without worrying about paying anything back. Under normal circumstances, this period lasts between six months and one year after a course is finished, however, interest may still build during this time.
        </p>
        <p className='md:text-sm text-xs pt-2 '>
          <strong>5.Repayment Schedule:</strong> Another thing to remember is the repayment schedule. This will outline how you will repay your education loans through a series of scheduled payments. This will always vary depending on the lender and the amount you have taken as a loan.
        </p>

      </div>
      <div className='pt-5'>
        <H2 variant="h2">Types of Education Loans for Studying Abroad</H2>
        <p className='md:text-sm text-xs pt-3 text-justify'>
          Let's understand what are the different types of education loans that are available in the market. So, these loans basically fall into two categories that are secured and unsecured loans. Both of the options have their own benefits and requirements.
        </p>
      </div>
      <div className='pt-5'>
        <H3 variant="h3">Secured Education Loan</H3>
        <p className='md:text-sm text-xs pt-3 text-justify'>
          When you take a secured loan, you provide collateral such as immovable property, fixed deposits, or an insurance policy, which serves as security for the loan offered by the lender.
        </p>
      </div>
      <div className='pt-5'>
        <H3 variant="h3">Unsecured Education Loan</H3>
        <p className='md:text-sm text-xs pt-3 text-justify'>
          An unsecured study loan that is also referred to as a collateral-free education loan, is a financial aid option that covers educational expenses without the need for the borrower to provide any assets as security.
        </p>
      </div>
      <div className='pt-5'>
        <H4 variant="h4">What does collateral mean</H4>
        <p className='md:text-sm text-xs pt-3 text-justify'>
          Collateral is an asset you give to a lender as security for your loan for study abroad. If you fail to repay the loan, the lender can take ownership of the collateral to recover the money.
        </p>
        <p className='md:text-sm text-xs pt-2'>
          <strong>Examples of collateral:</strong>
        </p>
        <ul className="list-disc pl-6 md:text-sm space-y-3 text-xs pt-1">
          <li>Property (House, Land, or Apartment)</li>
          <li>Fixed Deposits (FDs)</li>
          <li>Gold or Jewelry</li>
          <li>Stocks or Investments</li>
          <li>Vehicles (Car or Bike)</li>
        </ul>
      </div>
      <div className='pt-5'>
        <H4 variant="h4">Loan Amount You Can Get Against Collateral</H4>
        <p className='md:text-sm text-xs pt-3'>
          The loan amount you can get depends on the lenders as per their terms of different loan schemes, but it's usually 70% to 80% of the collateral's value.
        </p>
      </div>

      <div className='overflow-auto pt-5 max-w-[1280px]'>

        <TableContainer component={Paper} className='!rounded-none'>
          <Table sx={{ minWidth: 650, border: '1px solid black' }}>
            <TableHead>
              <TableRow>
                <StyledTableCell sx={{ border: '1px solid black' }} className='md:text-sm text-xs'>Secured Education Loan</StyledTableCell>
                <StyledTableCell sx={{ border: '1px solid black' }} className='md:text-sm text-xs'>Unsecured Education Loan</StyledTableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {securedVsUnsecured.map((row, index) => (
                <StyledTableRow key={index} index={index}>
                  <TableCell sx={{ border: '1px solid black' }} className='md:text-sm text-xs'>{row.secured}</TableCell>
                  <TableCell sx={{ border: '1px solid black' }} className='md:text-sm text-xs'>{row.unsecured}</TableCell>
                </StyledTableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </div>
      <div className='pt-5 text-justify'>
        <H2 variant="h2">Different Types of Lenders Providing Education Loans for Studying Abroad</H2>
        <p className='md:text-sm text-xs pt-3 '>
          When you think about taking on the expenses of studying abroad, there are lots of different lenders offering education loans with different terms and things to consider. In the following, we have summarized the main categories of lenders from which you can choose to fund your studies.
        </p>
        <p className='md:text-sm text-xs pt-3 '>
          <strong>Banks:</strong> So, banks are among the most popular institutions for availing education loans for studying abroad. Banks provide secured (collateral-based) as well as unsecured loans based on the loan amount and your financial history. Public sector banks have a lower rate of interest but can be more stringent on eligibility as well as longer processing time. Private sector banks provide quicker approval turnaround as well as flexibility in terms but higher interest rates can be charged. Subsidized education loans as well as special schemes for meritorious students are provided by most banks.
        </p>
        <p className='md:text-sm text-xs pt-3'>
          <strong>International lenders:</strong> The second category is international lenders. They are large financial institutions from outside India and specialize in providing loans to foreign students. They never require any collaterals or co-applicants. However since the institutions are outside India, they typically give money in foreign currencies such as USD, GBP, or EUR. The advantage is that they provide more student-friendly repayment terms and faster processing.
        </p>
        <p className='md:text-sm text-xs pt-3'>
          <strong>NBFCs:</strong> NBFCs are important in the study abroad loan sector as they also offer funding to students who do not meet the bank loan criteria based on any lack of collateral or co-signer's income. They offer fast loan approval and repayment options as per your needs at relatively higher interest rates than those of public sector banks.
        </p>
      </div>
      <div className='pt-5'>
        <H3 variant="h3">Public Banks</H3>
        <p className='md:text-sm text-xs pt-3'>
          <strong>State Bank of India (SBI):</strong>
        </p>
        <p className='md:text-sm text-xs pt-3'>
          SBI is a popular choice for students applying for study abroad loans. They offer an abroad education loan under the Global Ed-Vantage scheme. Here are some details and features:
        </p>
        <ul className="list-disc pl-6 md:text-sm space-y-3  text-xs pt-1">
          <li><strong>Loan Amount:</strong> Up to INR 2.5 crores with collateral and INR 50 Lakhs without collateral.</li>
          <li><strong>Loan Tenure:</strong> 15 years</li>
          <li><strong>Interest Rate:</strong> 9.65% for women and 10.15% for men.</li>
          <li><strong>Moratorium Period:</strong> Course duration and an additional 12 months.</li>
          <li><strong>Disbursement:</strong> Pre and post-disbursement options are available.</li>
        </ul>
        <p className='md:text-sm text-xs pt-3'>
          <strong>Punjab National Bank (PNB):</strong>
        </p>
        <p className='md:text-sm text-xs pt-3'>
          PNB is also a private sector bank and provides study abroad loans under its Udaan scheme.
        </p>
        <ul className="list-disc pl-6 md:text-sm text-xs space-y-3  pt-1">
          <li><strong>Loan Amount:</strong> Up to INR 2 crores with collateral.</li>
          <li><strong>Loan Tenure:</strong> 15 years</li>
          <li><strong>Interest Rate:</strong> 9.25% for both males and females for 50 listed universities. For unlisted universities, 10.50% for males and 10.00% for females.</li>
          <li><strong>Moratorium Period:</strong> Course duration and an additional 12 months.</li>
          <li><strong>Disbursement:</strong> Pre and post-disbursement options are available.</li>
        </ul>
      </div>
      <div className='pt-5'>
        <H3 variant="h3">Private Banks</H3>
        <p className='md:text-sm text-xs pt-3'>
          <strong>ICICI Bank:</strong>
        </p>
        <p className='md:text-sm text-xs pt-3'>
          When we think of private sector banks, ICICI is a big name. Here are some details about its study abroad loan:
        </p>
        <ul className="list-disc pl-6 md:text-sm text-xs space-y-3  pt-1">
          <li><strong>Loan Amount:</strong> Up to INR 2 crores and a minimum of INR 20 Lakhs.</li>
          <li><strong>Loan Tenure:</strong> 10 years</li>
          <li><strong>Interest Rate:</strong> 10.25% for secured loans and 11.25% for unsecured loans.</li>
          <li><strong>Moratorium Period:</strong> Course duration and an additional 6 months.</li>
          <li><strong>Disbursement:</strong> Pre and post-disbursement options are available.</li>
        </ul>
        <p className='md:text-sm text-xs pt-3'>
          <strong>Axis Bank:</strong>
        </p>
        <p className='md:text-sm text-xs pt-3'>
          Axis Bank provides loans for studying abroad and they tailor it according to your needs
        </p>
        <ul className="list-disc pl-6 md:text-sm text-xs space-y-3  pt-1">
          <li><strong>Loan Amount:</strong> Up to INR 1 crore without collateral.</li>
          <li><strong>Loan Tenure:</strong> 15 years</li>
          <li><strong>Interest Rate:</strong> 11% to 11.5% based on the category.</li>
          <li><strong>Moratorium Period:</strong> Course duration and an additional 6 months.</li>
          <li><strong>Disbursement:</strong> Pre and post-disbursement options are available.</li>
        </ul>
      </div>
      <div className='pt-5'>
        <H3 variant="h3">Non-Banking Financial Companies</H3>
        <p className='md:text-sm text-xs pt-3'>
          <strong>Credila:</strong>
        </p>
        <p className='md:text-sm text-xs pt-3'>
          Credila, a subsidiary of HDFC Bank, provides education loans with competitive interest rates compared to other private banks. Here are its key features:
        </p>
        <ul className="list-disc pl-6 md:text-sm text-xs space-y-3  pt-1">
          <li><strong>Loan Amount:</strong> Up to INR 75 Lakhs without collateral.</li>
          <li><strong>Loan Tenure:</strong> 10 years</li>
          <li><strong>Interest Rate:</strong> 11% per annum.</li>
          <li><strong>Moratorium Period:</strong> Course duration and an additional 6 months.</li>
          <li><strong>Disbursement:</strong> Pre and post-disbursement options are available.</li>
        </ul>
        <p className='md:text-sm text-xs pt-3'>
          <strong>Avanse:</strong>
        </p>
        <p className='md:text-sm text-xs pt-3'>
          Avanse Financial Services also specializes in providing education loans to Indian students for both domestic and international studies. Here are some details:
        </p>
        <ul className="list-disc pl-6 md:text-sm text-xs space-y-3  pt-1">
          <li><strong>Loan Amount:</strong> Up to INR 50 Lakhs without collateral.</li>
          <li><strong>Loan Tenure:</strong> 15 years</li>
          <li><strong>Interest Rate:</strong> 11.5%, based on the category.</li>
          <li><strong>Moratorium Period:</strong> Course duration and an additional 6 months.</li>
          <li><strong>Disbursement:</strong> Pre and post-disbursement options are available.</li>
        </ul>
      </div>
      <div className='pt-5'>
        <H3 variant="h3">International Lenders</H3>
        <p className='md:text-sm text-xs pt-3'>
          <strong>MPower:</strong>
        </p>
        <p className='md:text-sm text-xs pt-1'>
          This institution could be a right fit for you if you do not have cosigner or a collateral and it means the process of getting your loan for studying abroad will become easier. Below are the basic details:
        </p>
        <ul className="list-disc pl-6 md:text-sm text-xs space-y-3  pt-1">
          <li><strong>Loan Amount:</strong> Up to USD 200,000 without collateral.</li>
          <li><strong>Loan Tenure:</strong> 10 years</li>
          <li><strong>Interest Rate:</strong> 12% per annum.</li>
          <li><strong>Moratorium Period:</strong> Course duration and an additional 6 months.</li>
          <li><strong>Disbursement:</strong> Pre and post-disbursement options are available.</li>
        </ul>
      </div>

      <div className='pt-5'>
        <H2 variant="h2">Study Abroad Education Loan Interest Rates</H2>
        <p className='md:text-sm text-xs pt-3'>
          The interest rates for your education loan abroad vary from lender to lender and it also depends upon if you are applying with collateral or without it. In the table below, you will find a list of lenders and the interest rates they generally charge:
        </p>
        <div className='overflow-auto max-w-[1280px] pt-5'>

          <TableContainer component={Paper}>
            <Table sx={{ minWidth: 650, border: '1px solid black' }}>
              <TableHead>
                <TableRow>
                  <StyledTableCell className='w-1/2 md:text-sm text-xs' sx={{ border: '1px solid black' }}>Lender</StyledTableCell>
                  <StyledTableCell className='w-1/2 md:text-sm text-xs' sx={{ border: '1px solid black' }}>Interest Rate</StyledTableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {interestRates.map((row, index) => (
                  <StyledTableRow key={row.lender} index={index}>
                    <TableCell sx={{ border: '1px solid black' }} className='md:text-sm text-xs font-bold'>{row.lender}</TableCell>
                    <TableCell sx={{ border: '1px solid black' }} className='md:text-sm text-xs'>{row.rate}</TableCell>
                  </StyledTableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </div>
      </div>
      <div className='pt-5'>
        <H2 variant="h2">Requirements for Getting a Study Abroad Loan</H2>
        <p className='md:text-sm text-xs pt-3'>
          To be eligible for an education loan for studying abroad, you typically need to meet several criteria set by financial institutions. Here are the common eligibility requirements:
        </p>
        <div className="overflow-auto max-w-[1280px] pt-5">

          <TableContainer component={Paper} className='!rounded-none'>
            <Table sx={{ minWidth: 650, border: '1px solid black' }}>
              <TableHead>
                <TableRow>
                  <StyledTableCell className='w-1/2 md:text-sm text-xs' sx={{ border: '1px solid black' }}>Requirement</StyledTableCell>
                  <StyledTableCell className='w-1/2 md:text-sm text-xs' sx={{ border: '1px solid black' }}>Description</StyledTableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {requirements.map((row, index) => (
                  <StyledTableRow key={row.requirement} index={index}>
                    <TableCell sx={{ border: '1px solid black' }} className='md:text-sm text-xs font-bold'>{row.requirement}</TableCell>
                    <TableCell sx={{ border: '1px solid black' }} className='md:text-sm text-xs'>{row.description}</TableCell>
                  </StyledTableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </div>
      </div>


    </div>
  );
};

export default EducationLoanComponent;