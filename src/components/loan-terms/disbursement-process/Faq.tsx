import React from 'react';
import {
    Paper,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
} from '@mui/material';
import FaqAccordion from '../../services/common/FaqServices';

const faqProdigy = [
    {
        question: "Can I get my disbursement done whenever I want?",
        answer:
            "The disbursement generally depends on the lender, as every lender has different policies. So, make sure that you make it clear with the lender so that you don’t miss your deadline.",
    },
    {
        question: "When you can expect to see your funds in your account after disbursement of your loan amount?",
        answer:
            "Once your application is approved, it will take around 10 – 15 days, and you will be able to see the disbursed amount in your bank account.",
    },
    {
        question: "What should I do if there's a delay in disbursement?",
        answer:
            "In case of a delay, you should contact your bank immediately to find out the cause of the delay and provide any additional information or documents they may require. If you are taking your education loan with the help of EpiCred, we will take care of everything.",
    },
    {
        question: "Can the loan amount be disbursed directly to my account?",
        answer:
            "In most cases, the tuition fee is directly transferred to the university account. It is possible that you can get other amounts for your living expenses directly into your account.",
    },
    {
        question: "What documents will I need in the process of an education loan disbursement?",
        answer:
            "The main documents that you will require in the process of education loan disbursement are your admission letter, passport and visa, and a formal disbursement letter.",
    },
    {
        question: "Is there any fee charged during the disbursement process?",
        answer: (
            <div>
                <p className="mb-4">
                    Some banks or NBFCs may charge processing fees or administrative charges during disbursement. This varies by lender. Here are some:
                </p>
                <div className="overflow-auto max-w-[1070px] mx-auto w-full">
                    <TableContainer component={Paper}>
                        <Table sx={{ minWidth: 650 }} aria-label="loan comparison table">
                            <TableHead>
                                <TableRow sx={{ backgroundColor: "#640075", border: "1px solid black" }}>
                                    {["Lenders and Banks", "Details"].map((header, index) => (
                                        <TableCell
                                            key={index}
                                            sx={{
                                                color: "#fff",
                                                fontWeight: "bold",
                                                border: "1px solid black",
                                            }}
                                            className='w-1/2'
                                        >
                                            {header}
                                        </TableCell>
                                    ))}
                                </TableRow>
                            </TableHead>
                            <TableBody>
                                {[
                                    {
                                        step: "Avanse",
                                        detail: "Up to 2%",
                                    },
                                    {
                                        step: "InCred",
                                        detail: "1% - 1.5% of your loan amount ",
                                    },
                                    {
                                        step: "Credila",
                                        detail: "1% to 1.25% of the loan amount ",
                                    },
                                    {
                                        step: "Auxilo",
                                        detail: "2% of the sanction loan amount or as per Sanction Letter ",
                                    },
                                    {
                                        step: "ICICI ",
                                        detail: "0.5% to 2% ",
                                    },
                                    {
                                        step: "Prodigy",
                                        detail: "USD 500 ",
                                    },
                                ].map((row, index) => (
                                    <TableRow
                                        key={index}
                                        sx={{ backgroundColor: index % 2 === 0 ? "#FFFFFF" : "#EFE5FF" }}
                                    >
                                        <TableCell sx={{ fontWeight: "bold", border: "1px solid black" }}>
                                            {row.step}
                                        </TableCell>
                                        <TableCell sx={{ border: "1px solid black" }}>{row.detail}</TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </TableContainer>
                </div>
            </div>
        ),
    },
    {
        question: "Can the disbursed amount be used for visa application as proof of funds?",
        answer:
            "Indeed, you can use your education loan sanction letter as proof of funds during the visa application process.",
    },
    {
        question: "Can I change the disbursement schedule later?",
        answer:
            "It depends on the lender. You may be allowed to modify the disbursement plan by submitting a formal request with valid reasons and supporting documents.",
    },
];

const FaqPage = () => {
    return (
        <div className="mt-12">
            <h2 className=" text-center py-10 font-bold lg:text-2xl md:text-xl text-base relative">
                Frequently Asked
                <h2 className="text-gradient ml-2 lg:inline xl:inline md:inline">Questions</h2>
            </h2>
            <FaqAccordion data={faqProdigy} />
        </div>
    );
};

export default FaqPage;
