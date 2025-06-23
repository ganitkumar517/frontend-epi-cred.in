import React from 'react';
import SendIcon from '@mui/icons-material/Send';
import {
    Table, TableBody, TableCell, TableContainer,
    TableHead, TableRow, Paper
} from '@mui/material';

const EligibilityCredila = () => {

    const documenttabledata = [
        { type: 'Identity Proof', applicable: "PAN/Passport/Driver's License/ Voter ID card or government-issued identification document." },
        { type: 'Address Proof', applicable: "Recent utility bills (telephone, electricity, water, gas), driving license, Aadhaar card." },
        {
            type: 'Academic Records', applicable: <div className='flex flex-col gap-2'>
                <p >1. 10th-grade mark sheet</p>
                <p >2. 12th-grade mark sheet</p>
                <p >3. Undergraduate results (semester-wise)</p>
                <p >Entrance exam results (e.g., GMAT, GRE, TOEFL, IELTS)</p>
            </div>
        },
        { type: 'Statement of Expenses', applicable: "Detailed breakdown of educational expenses provided by the university" },
        { type: 'Passport-Sized Photographs', applicable: "Recent photographs of the applicant and co-applicants" },
    ];

    const coApplicantDocumentsData = [
        { type: 'Identity Proof', applicable: "PAN Card, Passport, Driver's License, Voter ID or any other government-issued identification document" },
        { type: 'Address Proof', applicable: "Recent copy of telephone bill, electricity bill, water bill, piped gas bill, driving license, or Aadhaar card" },
        {
            type: 'Income Documents', applicable: <div className='flex flex-col gap-2'>
                <p className='font-bold'>For Salaried Co-Applicants:</p>
                <ul className='list-disc pl-4'>
                    <li>Latest 2 salary slips</li>
                    <li>Latest 6 months bank statement of the salary account</li>
                </ul>

                <p className='font-bold'>For Self-Employed Co-Applicants:</p>
                <ul className='list-disc pl-4'>
                    <li>Last 2 years ITR with computation of income</li>
                    <li>Last 2 years audited balance sheet</li>
                    <li>Last 6 months bank statement</li>
                    <li>Proof of turnover (latest sales/service tax return)</li>
                </ul>
            </div>
        },
        {
            type: 'Collateral Documents (If Applicable)', applicable: <div className='flex flex-col gap-2'>
                <span> <span className='font-bold'>Property Documents:</span>  Original property documents if property is used as collateral</span>
                <span> <span className='font-bold'>Fixed Deposit Receipt:</span>  Original fixed deposit receipt if used as collateral</span>
            </div>
        },
    ];

    return (
        <div className='flex flex-col  lg:text-xl mxs:text-base text-sm lg:px-20 md:px-10 px-4 mt-12  font-light'>
            <h2 className='md:text-xl lg:text-2xl text-base font-bold text-center'>
                Eligibility Requirements for Securing
                <span className='text-gradient'> an Credila Education Loan</span>
            </h2>
            <p className=' text-justify py-6 md:text-sm text-xs  font-light'>
                Here are the basic general eligibility criteria you will need to fulfill to get an Education Loan from Credila:
            </p>
            <div className="grid grid-cols-1  md:gap-5 gap-5">
                {[
                    "First, you need to be an Indian citizen, and your age should be between 18 to 35 years.",
                    "A good academic background is also essential. Specific marks are not required but a good academic performance will increase your chances to get an education loan.",
                    "While Credila does pre-admission loans, it is necessary that you get an offer of admission from a recognized university. After this, the amount will be disbursed to your account.",
                    "A co-applicant is necessary if you are choosing to apply for an unsecured loan.",
                    "If you are applying for a secure loan, you will have to put up something as collateral. This could be residential property, non-agricultural land, or fixed deposits."
                ].map((text, index) => (
                    <div key={index} className="flex items-center gap-4">
                        <SendIcon className="text-[#1F3F77] w-5 h-5" />
                        <p className="md:text-sm text-xs">{text}</p>
                    </div>
                ))}
            </div>


            <h2 className='md:text-xl lg:text-2xl text-base font-bold text-center mt-12'>
                Documentation Checklist for
                <span className='text-gradient'> Credila Student Loans</span>
            </h2>
            <p className=' text-justify py-6 md:text-sm text-xs  font-light'>
                To apply for an education loan, you will need to provide a comprehensive set of documents. Below, we have created a complete list of documents that you will require to apply for Credila education loan:</p>
            <h2 className='md:text-xl lg:text-2xl text-base font-bold text-center'>
                Applicant's
                <span className='text-gradient'>  Documents</span>
            </h2>

            <div className='flex flex-col justify-center items-center pt-8 px-4'>
                <div className="overflow-auto w-full  max-w-[1280px]">
                    <TableContainer component={Paper}>
                        <Table sx={{ minWidth: 650 }} aria-label="applicant document checklist table">
                            <TableHead>
                                <TableRow sx={{ backgroundColor: '#640075' }}>
                                    {['Document Type', 'Documents Applicable'].map(
                                        (header, index) => (
                                            <TableCell key={index} sx={{ color: '#fff', fontWeight: 'bold', border: '1px solid black', textAlign: 'center' }} className='w-1/2  !text-[12px] !sm:text-[14px]'>
                                                {header}
                                            </TableCell>
                                        )
                                    )}
                                </TableRow>
                            </TableHead>
                            <TableBody>
                                {documenttabledata.map((row, index) => (
                                    <TableRow
                                        key={index}
                                        sx={{ backgroundColor: index % 2 === 0 ? '#FFFFFF' : '#F3E5F5' }}
                                    >
                                        <TableCell sx={{ fontWeight: 'bold', border: '1px solid black' }} className='  !text-[12px] !sm:text-[14px]'>{row.type}</TableCell>
                                        <TableCell sx={{ border: '1px solid black' }} className='  !text-[12px] !sm:text-[14px]'>{row.applicable}</TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </TableContainer>
                </div>
            </div>

            {/* Co-Applicant's Documents Section */}
            <h2 className='md:text-xl lg:text-2xl text-base font-bold text-center mt-6'>
                Co-Applicant's
                <span className='text-gradient'> Documents</span>
            </h2>

            <div className='flex flex-col justify-center items-center pt-8 '>
                <div className="overflow-auto w-full  max-w-[1280px]">
                    <TableContainer component={Paper}>
                        <Table sx={{ minWidth: 650 }} aria-label="co-applicant document checklist table">
                            <TableHead>
                                <TableRow sx={{ backgroundColor: '#640075' }}>
                                    {['Document Type', 'Documents Applicable'].map(
                                        (header, index) => (
                                            <TableCell key={index} sx={{ color: '#fff', fontWeight: 'bold', border: '1px solid black', textAlign: 'center' }} className='w-1/2   !text-[12px] !sm:text-[14px]'>
                                                {header}
                                            </TableCell>
                                        )
                                    )}
                                </TableRow>
                            </TableHead>
                            <TableBody>
                                {coApplicantDocumentsData.map((row, index) => (
                                    <TableRow
                                        key={index}
                                        sx={{ backgroundColor: index % 2 === 0 ? '#FFFFFF' : '#F3E5F5' }}
                                    >
                                        <TableCell sx={{ fontWeight: 'bold', border: '1px solid black' }} className='  !text-[12px] !sm:text-[14px]'>{row.type}</TableCell>
                                        <TableCell sx={{ border: '1px solid black' }} className='  !text-[12px] !sm:text-[14px]'>{row.applicable}</TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </TableContainer>
                </div>
            </div>
        </div>
    );
};

export default EligibilityCredila;