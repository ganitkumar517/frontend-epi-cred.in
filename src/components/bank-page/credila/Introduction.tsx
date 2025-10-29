import React from 'react';
import {
    Table, TableBody, TableCell, TableContainer,
    TableHead, TableRow, Paper
} from '@mui/material';
import SendIcon from '@mui/icons-material/Send';

const Introduction = () => {
    // Data for the Interest Rate Breakdown table
    const interestRateData = [
        {
            studyAbroad: 'Not specified, varies by profile',
            studyInIndia: 'Not specified, varies by profile',
            remarks: 'Linked to CBLR + spread based on profile',
        },
    ];

    return (
        <div className='flex flex-col gap-6 lg:text-xl mxs:text-base text-sm lg:px-20 md:px-10 px-4 mt-12 font-light'>
            {/* Introductory Paragraphs */}
            <p className='md:text-sm text-xs font-light '>Previously known as HDFC Credila, Credila has been a pioneering non-banking financial company in the nation, enabling numerous students to fulfill their educational dreams.</p>
            <p className='md:text-sm text-xs font-light  '>Credila Financial Services, the pioneer education loan company of India, provides customized education loan solutions to study abroad aspirants. With coverage of more than 1000 institutes in 35 nations, Credila is unique in offering customized loan facilities depending on the course and country choice of the applicant. The Credila student loan customized solution makes sure that the specific finance requirement of every student is addressed, making Credila the study abroad aspirant's favored finance provider.</p>

            {/* Types section */}
            <h2 className='md:text-xl lg:text-2xl text-base font-bold text-center mt-4'>
                Types of Education Loans:
                <span className='text-gradient'> Offered by Credila</span>
            </h2>

            <p className='md:text-sm text-xs font-light '>
                Credila provides loans for all types of your needs. Whether you want to pursue studies in India or abroad, Credila has got everything covered. You will be provided with both options collateral and even non-collateral. Credila is reported to have extremely low interest charges and full coverage of education expenses. Due to that, it is in most demand among students who would like to pursue studies in India or abroad.
            </p>

            {/* Interest Rate Breakdown Section */}
            <h2 className='md:text-xl lg:text-2xl text-base font-bold text-center mt-4'>
                Credila Education Loan:
                <span className='text-gradient'>   Interest Rate Breakdown</span>
            </h2>
            <p className='md:text-sm text-xs font-light '>When you finance your higher education, you must know the rate of interest. Credila provides education loans at competitive rates of interest. Credila's interest rates for education loans start from 10.25%. This will change depending on various factors and thus can go upwards. Factors like whether you are taking a secured or unsecured loan, and your academic profile matter a lot. Plus, your target university and the chosen destination are also major factors.</p>

            {/* Interest Rate Breakdown Table */}
            <div className='flex flex-col justify-center items-center '>
                <div className="overflow-auto w-full  max-w-[1280px]">
                    <TableContainer component={Paper} className='!rounded-none'>
                        <Table sx={{ minWidth: 650 }} aria-label="interest rate breakdown table">
                            <TableHead>
                                <TableRow sx={{ backgroundColor: '#640075' }}>
                                    {['Study Abroad', 'Study in India', 'Remarks'].map(
                                        (header, index) => (
                                            <TableCell key={index} sx={{ color: '#fff', fontWeight: 'bold', border: '1px solid black' }} className='w-1/3text-xs md:text-sm'>
                                                {header}
                                            </TableCell>
                                        )
                                    )}
                                </TableRow>
                            </TableHead>
                            <TableBody>
                                {interestRateData.map((row, index) => (
                                    <TableRow
                                        key={index}
                                        sx={{ backgroundColor: index % 2 === 0 ? '#FFFFFF' : '#F3E5F5' }} // Alternating row colors, light purple
                                    >
                                        <TableCell sx={{ fontWeight: 'bold', border: '1px solid black' }} className='text-xs md:text-sm'>{row.studyAbroad}</TableCell>
                                        <TableCell sx={{ border: '1px solid black' }} className='text-xs md:text-sm'>{row.studyInIndia} </TableCell>
                                        <TableCell sx={{ border: '1px solid black' }} className='text-xs md:text-sm'>{row.remarks}</TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </TableContainer>
                </div>
            </div>

            {/* Factors Affecting Interest Rates */}
            <p className='md:text-sm text-xs font-light '>If you take secured loans, they typically have lower interest rates compared to unsecured loans. But the positive thing about Credila's is that it is flexible. So even if you do not qualify on some pre-set parameters, they also offer you tailor-made loans. But interest rates for this customized plan are not fix and may vary on different factors like:</p>
            <div className="grid grid-cols-1  md:gap-5 gap-5">
                {[
                    "Your academic profile",
                    "Ranking of the university where you want to study",
                    "Your choice of country and the course",
                    "Repayment capacity of the co-borrower provided by you",
                    "Employment prospects post-course completion"
                ].map((text, index) => (
                    <div key={index} className="flex items-start justify-start gap-4">
                        <SendIcon className="text-[#1F3F77] mt-0.5  w-4 h-4" />
                        <p className="md:text-sm text-xs font-medium">{text}</p>
                    </div>
                ))}
            </div>

            {/* expenses section */}
            <h2 className='md:text-xl lg:text-2xl text-base font-bold text-center mt-4'>
                What Expenses are Covered by
                <span className='text-gradient'>   Credila Education Loans?</span>
            </h2>
            <p className='md:text-sm text-xs font-light '>
                Credila education loan covers most of the expenses incurred for higher studies, whether in India or overseas. Following are the major expenses covered:
            </p>
            <div className="grid md:grid-cols-2 grid-cols-1  md:gap-5 gap-5">
                {[
                    "Up to 100% of the tuition fees",
                    "Your living expenses",
                    "Library and Laboratory Costs",
                    "Miscellaneous Costs",
                ].map((text, index) => (
                    <div key={index} className="flex items-center gap-4">
                        <SendIcon className="text-[#1F3F77] w-4 h-4 mt-0.5" />
                        <p className="md:text-sm text-xs">{text}</p>
                    </div>
                ))}
            </div>
            <p className='md:text-sm text-xs font-bold text-center  '>
                Need help getting a Credila Education Loan? Contact us today for expert guidance and a hassle-free loan process
            </p>
            <a href='#form' className='mx-auto'>
                <button
                    className=" md:text-base my-4 text-xs shin bg-custom-effect p-2 w-full lg:w-[200px] rounded-lg text-white font-bold hover:scale-105 transition-custom mx-auto"
                >
                    Talk To our Expert
                </button>
            </a>
            {/* courses */}
            <h2 className='md:text-xl lg:text-2xl text-base font-bold text-center mt-4'>
                Courses Eligible for
                <span className='text-gradient'> Credila Education Loan</span>
            </h2>
            <p className='md:text-sm text-xs font-light '>
                Credila generally covers loans for a wide range of courses, both in India and abroad. These are some of the common courses covered under Credila education loan:
            </p>
            <div className="grid grid-cols-1  md:gap-5 gap-5">
                {[
                    { title: 'Undergraduate Programs', description: 'Courses leading to a bachelor\'s degree such as B.Tech, B.E., B.Sc., B.Com, etc.' },
                    { title: 'Postgraduate Programs', description: 'Courses leading to a master\'s degree such as M.Tech, MBA, M.Sc., M.Com, etc.' },
                    { title: 'Specialized Courses', description: 'Courses in fields like Aviation, Hospitality, Fashion Design, Mass Communication, etc.' },
                    { title: 'Skill Development Programs', description: 'Courses certified by Skill Development and Entrepreneurship organizations.' },
                ].map((course, index) => (
                    <div key={index} className="flex flex-col gap-2 p-4 rounded-md" style={{ background: 'linear-gradient(90deg, #EDF4FF 0%, #F7FAFF 100%)', borderLeft: '1.5px solid #07007D' }}>
                        <p className='md:text-base text-sm font-bold'>{course.title}</p>
                        <div className="flex items-center gap-4 font-light">
                            <SendIcon className="text-[#1F3F77] mt-0.5 w-4 h-4" />
                            <p className="md:text-sm text-xs">{course.description}</p>
                        </div>
                    </div>
                ))}
            </div>

        </div>
    );
};

export default Introduction;