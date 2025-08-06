import React from 'react'
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper } from '@mui/material';

const EducationLoanSchemes = () => {

    const column = [
        {
            bank: 'Up to ₹4 Lakh',
            interestRate: 'No collateral needed. However, coverage under the CGFSEL scheme is mandatory',
        },
        {
            bank: 'Above ₹4 Lakh and up to ₹7.5 Lakh',
            interestRate: 'Either a third-party guarantee that meets the bank’s criteria or inclusion under the CGFSEL scheme is necessary',
        },
        {
            bank: 'Above ₹7.5 Lakh',
            interestRate: 'Tangible assets as collateral, equal to or more than the total loan and interest during the study and grace period, must be provided and approved',
        },
    ];

    const columns = [
        {
            bank: 'Up to ₹40 Lakh',
            interestRate: 'No need for collateral or third-party assurance, regardless of the guarantor’s financial standing. Voluntarily offering collateral may make you eligible for a reduced interest rate',
        },
        {
            bank: 'Above ₹40 Lakh',
            interestRate: 'Physical collateral worth at least 50% of the sanctioned loan (including accrued interest during study and moratorium) must be provided. A 0.50% interest discount applies if 100% or more collateral is pledged',
        },
    ];

    return (
        <div className='flex flex-col gap-6 lg:px-20 md:px-10 px-4 '>
            <h2 className='md:text-xl lg:text-2xl text-base  font-bold text-center '>
                Education Loan Schemes Offered
                <span className='text-gradient'> by Union Bank of India</span>
            </h2>
            <p className='md:text-sm text-xs font-light'>Union Bank of India understands that every student’s journey is different. That is why it does not follow a one-size-fits-all approach when it comes to education loans. Instead, the bank offers different types of loan schemes tailored to different academic needs. Let’s see the main education loan options provided by Union Bank of India and what makes each one unique.</p>
            <h3 className='md:text-base text-sm font-semibold text-[#02347d]'>Union Education (STUDY IN INDIA/ABROAD/NRI STUDENTS)</h3>
            <p className='md:text-sm text-xs font-light'><span className='font-semibold'>Motive:</span> To support meritorious students in pursuing higher or professional education in India and abroad.</p>
            <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6  p-3 '>
                <h3 className='md:text-base text-sm py-3 font-semibold'>Eligibility for Students</h3>
                <div className="grid grid-cols-1  gap-4">
                    {[
                        "You need to be an Indian Citizen",
                        "Applicants should be admitted to a professional, technical, or higher education program in India or abroad through merit or entrance tests, with qualifying exams cleared if applicable",
                        "NRI students should hold an Indian Passport and have secured admission to a course for studies in India only",
                        "There is no age restriction in terms of minimum or maximum age"
                    ].map((text, index) => (
                        <div key={index} className="flex items-start md:gap-4 gap-2">
                            <CheckCircleIcon className="text-[#0066FF] md:w-5 md:h-5 w-4 h-4" />
                            <p className="md:text-sm text-xs">{text}</p>
                        </div>
                    ))}
                </div>
            </div>

            <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6  p-3 '>
                <h3 className='md:text-base text-sm py-3 font-semibold'>Eligibility for Co-applicants</h3>
                <div className="grid grid-cols-1  gap-4">
                    {[
                        "The student’s parent(s) must mandatorily be included as co-applicant(s) for the loan",
                        "For married applicants, the co-applicant may be the spouse, parents, or parents-in-law",
                        "If both parents are deceased, a close relative or legal guardian must be appointed as the co-applicant",
                        "The co-applicant should be an Indian national"
                    ].map((text, index) => (
                        <div key={index} className="flex items-start md:gap-4 gap-2">
                            <CheckCircleIcon className="text-[#0066FF] md:w-5 md:h-5 w-4 h-4" />
                            <p className="md:text-sm text-xs">{text}</p>
                        </div>
                    ))}
                </div>
            </div>
            <p className='md:text-sm text-xs font-semibold'>Courses Covered</p>
            <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6  p-3 '>
                <h3 className='md:text-base text-sm py-3 font-semibold'>In India</h3>
                <div className="grid grid-cols-1  gap-4">
                    {[
                        "Graduate, postgraduate, and diploma programs from recognized universities",
                        "Technical, professional, and management courses",
                        "Ph.D. programs from approved institutions"
                    ].map((text, index) => (
                        <div key={index} className="flex items-start md:gap-4 gap-2">
                            <CheckCircleIcon className="text-[#0066FF] md:w-5 md:h-5 w-4 h-4" />
                            <p className="md:text-sm text-xs">{text}</p>
                        </div>
                    ))}
                </div>
            </div>
            <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6  p-3 '>
                <h3 className='md:text-base text-sm py-3 font-semibold'>In Abroad </h3>
                <div className="grid grid-cols-1  gap-4">
                    {[
                        "Graduate and postgraduate degree programs offered by recognized foreign universities",
                        "Certified courses like those from CIMA (UK), CPA (USA), and similar reputed institutions",
                        "Ph.D. programs from accredited international universities"
                    ].map((text, index) => (
                        <div key={index} className="flex items-start md:gap-4 gap-2">
                            <CheckCircleIcon className="text-[#0066FF] md:w-5 md:h-5 w-4 h-4" />
                            <p className="md:text-sm text-xs">{text}</p>
                        </div>
                    ))}
                </div>
            </div>
            <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6  p-3 '>
                <h3 className='md:text-base text-sm py-3 font-semibold'>Quantum of Loan:</h3>
                <div className="grid grid-cols-1  gap-4">
                    {[
                        "Financial assistance will be provided based on actual need, subject to margin requirements",
                        "There is no fixed upper limit on the loan amount; it can be sanctioned based on eligibility and requirement",
                        "For NRI students, the maximum loan amount is ₹20 lakh, and up to ₹30 lakh for premier institutions"
                    ].map((text, index) => (
                        <div key={index} className="flex items-start md:gap-4 gap-2">
                            <CheckCircleIcon className="text-[#0066FF] md:w-5 md:h-5 w-4 h-4" />
                            <p className="md:text-sm text-xs">{text}</p>
                        </div>
                    ))}
                </div>
            </div>
            <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6  p-3 '>
                <h3 className='md:text-base text-sm py-3 font-semibold'>Margin</h3>
                <div className="grid grid-cols-1  gap-4">
                    {[
                        "No margin up to Rs.4 Lakh ",
                        "For loans above ₹4 lakh, the margin is 5% for studies in India and 15% for studies abroad",
                        "For NRI students (irrespective of the loan amount), the margin will be 15%"
                    ].map((text, index) => (
                        <div key={index} className="flex items-start md:gap-4 gap-2">
                            <CheckCircleIcon className="text-[#0066FF] md:w-5 md:h-5 w-4 h-4" />
                            <p className="md:text-sm text-xs">{text}</p>
                        </div>
                    ))}
                </div>
            </div>
            <p className='md:text-sm text-xs font-semibold'>Security / Collateral</p>
            <p className='md:text-sm text-xs font-light'>Here is a quick look at the collateral or security needed based on the loan amount you apply for:</p>
            <div className=" overflow-auto max-w-[1280px] mx-auto  w-full">
                <TableContainer component={Paper} className='!rounded-none'>
                    <Table sx={{ minWidth: 650 }} aria-label="loan comparison table">
                        <TableHead>
                            <TableRow
                                sx={{ backgroundColor: "#640075", border: "1px solid black" }}
                            >
                                {["Loan Amount Range", "Required Security"].map((header, index) => (
                                    <TableCell
                                        key={index}
                                        sx={{
                                            color: "#fff",
                                            fontWeight: "bold",
                                            border: "1px solid black",
                                        }}
                                        className="w-1/3 md:text-sm text-xs"
                                    >
                                        {header}
                                    </TableCell>
                                ))}
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {column.map((row, index) => (
                                <TableRow
                                    key={index}
                                    sx={{
                                        backgroundColor: index % 2 === 0 ? "#FFFFFF" : "#EFE5FF",
                                    }}
                                >
                                    <TableCell
                                        sx={{ fontWeight: "bold", border: "1px solid black" }} className='md:text-sm text-xs'
                                    >
                                        {row.bank}
                                    </TableCell>
                                    <TableCell sx={{ border: "1px solid black" }} className='md:text-sm text-xs'>
                                        {row.interestRate}
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>
            </div>
            <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6  p-3 '>
                <h3 className='md:text-base text-sm py-3 font-semibold'>Expenses Covered</h3>
                <div className="grid grid-cols-1  gap-4">
                    {[
                        "Tuition fee payable to college/ school/ university",
                        "Hostel/mess charges",
                        "Caution deposit, building fund/ refundable deposit supported by Institution bills/ receipts",
                        "Examination/ Library/ Laboratory fee",
                        "Insurance premium for the student borrower",
                        "Purchase of books/ equipment/ instruments/ uniforms",
                        "Travel expenses/ passage money for studies abroad",
                        "Purchase of computer/laptop at reasonable cost, if required for completion of the course",
                        "Any other expenses required to complete the course - like study tours, project work, thesis, etc.",
                        "Admission acceptance fee"
                    ].map((text, index) => (
                        <div key={index} className="flex items-start md:gap-4 gap-2">
                            <CheckCircleIcon className="text-[#0066FF] md:w-5 md:h-5 w-4 h-4" />
                            <p className="md:text-sm text-xs">{text}</p>
                        </div>
                    ))}
                </div>
            </div>
            <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6  p-3 '>
                <h3 className='md:text-base text-sm py-3 font-semibold'>Repayment Tenure</h3>
                <div className="grid grid-cols-1  gap-4">
                    {[
                        "The maximum repayment period is 15 years, regardless of the loan amount. If interest isn’t paid during the moratorium, it will be added to the principle when calculating the EMIs.",
                    ].map((text, index) => (
                        <div key={index} className="flex items-start md:gap-4 gap-2">
                            <CheckCircleIcon className="text-[#0066FF] md:w-5 md:h-5 w-4 h-4" />
                            <p className="md:text-sm text-xs">{text}</p>
                        </div>
                    ))}
                </div>
            </div>
            <h3 className='md:text-base text-sm font-semibold text-[#02347d]'>Union Medicos</h3>
            <p className='md:text-sm text-xs font-light'><span className='font-semibold'>Motive:</span> To cover all essential education-related expenses such as tuition fees, books, deposits, hostel and mess charges, living costs, gadgets, insurance, and admission fees.</p>
            <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6  p-3 '>
                <h3 className='md:text-base text-sm py-3 font-semibold'>Eligibility for Students</h3>
                <div className="grid grid-cols-1  gap-4">
                    {[
                        "Students who secure admission to full-time medical courses (MBBS, MD, MS) in premier institutes listed by Union Bank of India through entrance exams are eligible ",
                    ].map((text, index) => (
                        <div key={index} className="flex items-start md:gap-4 gap-2">
                            <CheckCircleIcon className="text-[#0066FF] md:w-5 md:h-5 w-4 h-4" />
                            <p className="md:text-sm text-xs">{text}</p>
                        </div>
                    ))}
                </div>
            </div>
            <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6  p-3 '>
                <h3 className='md:text-base text-sm py-3 font-semibold'>Eligibility for Co-applicants</h3>
                <div className="grid grid-cols-1  gap-4">
                    {[
                        "The co-applicant or guarantor can be either of the student’s parents or spouse",
                        "The income or financial standing of the co-applicant/guarantor will not be factored into loan approval",
                        'The co-applicant/guarantor must have a minimum credit score (CIC or equivalent) of 650 or a score of –1'
                    ].map((text, index) => (
                        <div key={index} className="flex items-start md:gap-4 gap-2">
                            <CheckCircleIcon className="text-[#0066FF] md:w-5 md:h-5 w-4 h-4" />
                            <p className="md:text-sm text-xs">{text}</p>
                        </div>
                    ))}
                </div>
            </div>
            <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6  p-3 '>
                <h3 className='md:text-base text-sm py-3 font-semibold'>Quantum of Laon</h3>
                <div className="grid grid-cols-1  gap-4">
                    {[
                        "Maximum loan amount: Up to ₹200 lakh",
                    ].map((text, index) => (
                        <div key={index} className="flex items-start md:gap-4 gap-2">
                            <CheckCircleIcon className="text-[#0066FF] md:w-5 md:h-5 w-4 h-4" />
                            <p className="md:text-sm text-xs">{text}</p>
                        </div>
                    ))}
                </div>
            </div>
            <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6  p-3 '>
                <h3 className='md:text-base text-sm py-3 font-semibold'>Margin</h3>
                <div className="grid grid-cols-1  gap-4">
                    {[
                        "A fixed margin of 10% applies, regardless of the loan amount",
                        "Scholarships received by the student will count toward the margin and must be deposited into the designated bank account "
                    ].map((text, index) => (
                        <div key={index} className="flex items-start md:gap-4 gap-2">
                            <CheckCircleIcon className="text-[#0066FF] md:w-5 md:h-5 w-4 h-4" />
                            <p className="md:text-sm text-xs">{text}</p>
                        </div>
                    ))}
                </div>
            </div>
            <p className='md:text-sm text-xs font-semibold'>Security / Collateral</p>
            <p className='md:text-sm text-xs font-light'>The type of security required depends on the loan amount. Here is a breakdown to guide you:</p>
            <div className=" overflow-auto max-w-[1280px] mx-auto  w-full">
                <TableContainer component={Paper} className='!rounded-none'>
                    <Table sx={{ minWidth: 650 }} aria-label="loan comparison table">
                        <TableHead>
                            <TableRow
                                sx={{ backgroundColor: "#640075", border: "1px solid black" }}
                            >
                                {["Loan Amount Range", "Required Security"].map((header, index) => (
                                    <TableCell
                                        key={index}
                                        sx={{
                                            color: "#fff",
                                            fontWeight: "bold",
                                            border: "1px solid black",
                                        }}
                                        className="w-1/3 md:text-sm text-xs"
                                    >
                                        {header}
                                    </TableCell>
                                ))}
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {columns.map((row, index) => (
                                <TableRow
                                    key={index}
                                    sx={{
                                        backgroundColor: index % 2 === 0 ? "#FFFFFF" : "#EFE5FF",
                                    }}
                                >
                                    <TableCell
                                        sx={{ fontWeight: "bold", border: "1px solid black" }} className='md:text-sm text-xs'
                                    >
                                        {row.bank}
                                    </TableCell>
                                    <TableCell sx={{ border: "1px solid black" }} className='md:text-sm text-xs'>
                                        {row.interestRate}
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>
            </div>
            <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6  p-3 '>
                <h3 className='md:text-base text-sm py-3 font-semibold'>Expenses Covered</h3>
                <div className="grid xl:grid-cols-6 md:grid-cols-2 grid-cols-1  gap-4">
                    {[
                        "Tuition Fees",
                        "Cost of books",
                        'Hostel charges',
                        "Mess charges",
                        "Living expenses",
                        "Insurance premium"
                    ].map((text, index) => (
                        <div key={index} className="flex items-start md:gap-4 gap-2">
                            <CheckCircleIcon className="text-[#0066FF] md:w-5 md:h-5 w-4 h-4" />
                            <p className="md:text-sm text-xs">{text}</p>
                        </div>
                    ))}
                </div>
            </div>
            <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6  p-3 '>
                <h3 className='md:text-base text-sm py-3 font-semibold'>Repayment Tenure</h3>
                <div className="grid grid-cols-1  gap-4">
                    {[
                        "The repayment period is up to 180 months (15 years) after the moratorium ends",
                    ].map((text, index) => (
                        <div key={index} className="flex items-start md:gap-4 gap-2">
                            <CheckCircleIcon className="text-[#0066FF] md:w-5 md:h-5 w-4 h-4" />
                            <p className="md:text-sm text-xs">{text}</p>
                        </div>
                    ))}
                </div>
            </div>


        </div>
    )
}

export default EducationLoanSchemes