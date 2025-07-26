import React, { useState } from "react";
import {
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Paper,
} from "@mui/material";
import ClaimFormDialog from "@/components/trending-page/ClaimFormDialog";

const TopOffers = () => {
    const [isDialogOpen, setIsDialogOpen] = useState(false);

    const handleTalkToExpert = () => {
        setIsDialogOpen(true);
    };

    const handleFormClose = () => {
        setIsDialogOpen(false);
    };
    const table3Data = [
        {
            bank: "Maximum loan amount",
            amount:
                "Upto $220,000",
        },
        {
            bank: "Interest rate ",
            amount:
                "Starting from 9.35%",
        },
        {
            bank: "Processing fee",
            amount:
                "USD 500",
        },
        {
            bank: "Moratorium period",
            amount:
                "6 months after classes end for full-time studies",
        },
        {
            bank: "Repayment tenure",
            amount:
                "20 years",
        },
    ];
    return (
        <div className="flex flex-col gap-6 justify-center px-4 md:px-10 lg:px-20  ">
            <h2 className="md:text-xl lg:text-2xl text-base   font-bold text-center">
                Top Lenders Offering Education
                <span className="text-gradient"> Loans Without a Co-Applicant</span>
            </h2>
            <p className="md:text-sm text-xs  font-light">
                Now, not all lenders provide no co-applicant education loans. There are only a few select NBFCs that will provide this flexibility.
            </p>
            <h2 className="md:text-xl lg:text-2xl text-base   font-bold text-center">
                <span className="text-gradient"> Prodigy Finance</span>
            </h2>
            <p className="md:text-sm text-xs  font-light">
                Prodigy Finance is a UK-based fintech company that lends education loans for graduate studies at partner colleges or universities. One must get accepted into any of the colleges listed by Prodigy Finance in order to request an education loan without collateral and a co-applicant. You can find the list of colleges supported by Prodigy Finance here
            </p>
            <p className="md:text-sm text-xs  font-light">
                Here are the main features of Prodigy Finance’s education loan:
            </p>
            <div className=" overflow-auto max-w-[1280px] mx-auto  w-full">
                <TableContainer component={Paper} className='!rounded-none'>
                    <Table sx={{ minWidth: 650 }} aria-label="loan comparison table">
                        <TableHead>
                            <TableRow
                                sx={{ backgroundColor: "#640075", border: "1px solid black" }}
                            >
                                {["Feature ", "Information "].map((header, index) => (
                                    <TableCell
                                        key={index}
                                        sx={{
                                            color: "#fff",
                                            fontWeight: "bold",
                                            border: "1px solid black",
                                            textAlign: 'center'
                                        }}
                                        className="w-1/3  text-xs md:text-sm"
                                    >
                                        {header}
                                    </TableCell>
                                ))}
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {table3Data.map((row, index) => (
                                <TableRow
                                    key={index}
                                    sx={{
                                        backgroundColor: index % 2 === 0 ? "#FFFFFF" : "#EFE5FF",
                                    }}
                                >
                                    <TableCell
                                        sx={{ fontWeight: "bold", border: "1px solid black" }}
                                        className="text-xs md:text-sm"
                                    >
                                        {row.bank}
                                    </TableCell>
                                    <TableCell sx={{ border: "1px solid black" }} className="text-xs md:text-sm">
                                        {row.amount}
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>
            </div>
            <div className=' mt-6'>
                <div className=' flex flex-col lg:flex-row justify-between items-center gap-6 lg:gap-0 px-4 xl:px-16 bg-[#02347D] text-white rounded-3xl py-8 md:py-10'>
                    <p className='md:text-sm text-xs font-light  max-w-full md:max-w-[600px] text-justify md:text-left'>
                        If you’re ever confused or not sure what to do, just ask someone for help. You can always call or text an EpiCred advisor or counselor—they’re there to guide you. EpiCred has helped thousands of students get advice on education loans and studying abroad. Whether you talk to someone directly or just get the information you need, it’s a great place to start your journey.
                    </p>
                    <a href="#form">
                        <button className='bg-white text-black w-full text-xs md:text-sm md:w-auto py-2 px-10 rounded-lg'>
                            <p
                                className='font-bold text-center text-gradient '

                            >
                                Talk To Our Expert
                            </p>
                        </button>
                    </a>
                </div>
            </div>
            <ClaimFormDialog
                isShow={isDialogOpen}
                onClose={handleFormClose}
                prize='Education Loan'
                onClickName="lenders Education Loan"
                leadBySource={typeof window !== 'undefined' ? window.location.href : 'fallback-url'}
            />
        </div>
    );
};

export default TopOffers;