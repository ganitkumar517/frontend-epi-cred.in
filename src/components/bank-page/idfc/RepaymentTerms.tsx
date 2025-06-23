import React from 'react'
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import {
    Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper
} from "@mui/material";


const RepaymentTerms = () => {
    const paymentData = [
        {
            method: "Type of Interest Rate",
            steps: [
                "Go to Quick Pay EMI portal",
                "Enter LAN or Mobile No. + DOB",
                "Select payment option (Billdesk/Paytm/UPI etc.)",
                "View loan details and enter payment amount",
                "Complete payment via Net Banking or card"
            ],
            paymentModes: "Net Banking, Debit Card, UPI, Wallets (Paytm, etc.)",
            receiptType: "E-receipt via SMS/Email"
        },
        {
            method: "Bank Branch",
            steps: [
                "Visit nearest IDFC FIRST Bank branch",
                "Carry LAN (from SMS)",
                "Provide Name, DOB, Mobile No.",
                "Make payment at service desk"
            ],
            paymentModes: "Cash, Cheque, DD, Debit Card",
            receiptType: "E-receipt via SMS/Email"
        },
        {
            method: "Novopay Retailers",
            steps: [
                "Visit nearest Novopay outlet",
                "Carry your Loan Account Number (LAN)",
                "Provide LAN to retailer",
                "Make cash payment"
            ],
            paymentModes: "Cash only",
            receiptType: "E-receipt via SMS"
        }
    ];

    return (
        <div className='flex flex-col gap-6 lg:px-20 md:px-10 px-4'>
            <h2 className='md:text-xl lg:text-2xl text-base   font-bold text-center  '>

                <span className='text-gradient'> IDFC First Bank Education Loan </span>Repayment Terms
            </h2>
            <p className=' text-justify  md:text-sm text-xs  font-light'>
                Students applying for an education loan must know these two factors about the repayment policy: repayment tenure and moratorium period.
            </p>
            <div className=''>
                <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6 p-3  '>
                    <div className="grid grid-cols-1  gap-4">
                        {[
                            <div className="flex flex-col gap-4">
                                <p><strong>Repayment Tenure</strong></p>
                                <div className="flex md:flex-row flex-col items-start md:items-center gap-4  justify-between">
                                    <p>→ IDFC First Bank offers students a repayment tenure of 15 years during which students need to pay back their education loan.</p>
                                </div>
                            </div>,
                            <div className="flex flex-col gap-4">
                                <p><strong>Moratorium Period</strong></p>
                                <div className="flex md:flex-row flex-col items-start md:items-center gap-4  justify-between">
                                    <p>→ Students can benefit from a moratorium period, which includes their course duration and an extra 12 months' grace period during which they can get settled in their career.</p>
                                </div>
                            </div>,
                        ].map((text, index) => (
                            <div key={index} className="flex items-start md:gap-4 gap-2">
                                <CheckCircleIcon className="text-[#0066FF]" />
                                <p className="md:text-sm text-xs">{text}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
            <p className='md:text-sm text-xs font-semibold'>Students can pay back their education loan to IDFC First Bank in the following ways:</p>
            <div className=" overflow-auto max-w-[1280px]  mx-auto  w-full">
                <TableContainer component={Paper} className='!rounded-none'>
                    <Table>
                        <TableHead sx={{ backgroundColor: "#640075" }}>
                            <TableRow>
                                <TableCell sx={{ color: "white", fontWeight: "bold", border: '1px solid black' }} className='text-xs md:text-sm'>
                                    Repayment Method
                                </TableCell>
                                <TableCell sx={{ color: "white", fontWeight: "bold", border: '1px solid black' }} className='text-xs md:text-sm'>
                                    Steps to Follow
                                </TableCell>
                                <TableCell sx={{ color: "white", fontWeight: "bold", border: '1px solid black' }} className='text-xs md:text-sm'>
                                    Payment Modes
                                </TableCell>
                                <TableCell sx={{ color: "white", fontWeight: "bold", border: '1px solid black' }} className='text-xs md:text-sm'>
                                    Receipt Type
                                </TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {paymentData.map((item, index) => (
                                <TableRow key={index} sx={{ backgroundColor: index % 2 === 0 ? '#FFFFFF' : '#EFE5FF' }}>
                                    <TableCell sx={{ border: '1px solid black' }} className='text-xs md:text-sm'>{item.method}</TableCell>
                                    <TableCell sx={{ border: '1px solid black' }} className='text-xs md:text-sm'>
                                        <ol className="list-decimal pl-4">
                                            {item.steps.map((step, i) => (
                                                <li key={i}>{step}</li>
                                            ))}
                                        </ol>
                                    </TableCell>
                                    <TableCell sx={{ border: '1px solid black' }} className='text-xs md:text-sm'>{item.paymentModes}</TableCell>
                                    <TableCell sx={{ border: '1px solid black' }} className='text-xs md:text-sm'>{item.receiptType}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>

            </div>
        </div>
    )
}

export default RepaymentTerms
