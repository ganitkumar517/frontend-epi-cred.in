import React from "react";
import {
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Paper,
} from "@mui/material";

const HowGovernment = () => {
    const table3Data = [
        {
            bank: "Sanction Letter",
            amount:
                "Issued after approval, includes all loan details and disbursement conditions",
        },
        {
            bank: "Disbursement Letter ",
            amount:
                "Student submits a formal request for each disbursement, specifying the amount and the recipient",
        },
        {
            bank: "Document Verification",
            amount:
                "Ongoing, especially before each installment",
        },
        {
            bank: "Payment Method",
            amount:
                "Direct to the university for tuition or to student/forex card for living expenses",
        },
        {
            bank: "Disbursement Schedule",
            amount:
                "Disbursement Schedule",
        },
        {
            bank: "Processing Time",
            amount:
                "Typically, 7-10 days after receiving the disbursement request letter, may be longer due to documentation",
        },
    ];

    const table4Data = [
        {
            bank: "Application and Approval",
            amount:
                "You can apply both online or offline and provide the necessary documents",
        },
        {
            bank: "Schedule the Disbursement",
            amount:
                "Decide on the timing and method of the disbursement",
        },
        {
            bank: "Loan Agreement and ECS Mandate",
            amount:
                "Sign the final loan agreement and ECS mandate form for automatic repayment deductions",
        },
        {
            bank: "Confirmation of Documents",
            amount:
                "Submit any additional documents required by the bank",
        },
        {
            bank: "Request for Disbursement",
            amount:
                "Submit the application for the loan disbursement and specify the amount and the recipient",
        },
        {
            bank: "Verification ",
            amount:
                "The bank will verify your status and communicate if any documents are pending from your side",
        },
        {
            bank: "Transfer of Funds",
            amount:
                "Once the verification is done, the bank will transfer the funds, and it may take 6 – 10 days",
        },
    ];

    const table5Data = [
        {
            bank: "Application Process",
            amount:
                "Fill the online application form and submit the required documents",
        },
        {
            bank: "Amount and Method",
            amount:
                "Choose the amount you need and the disbursement method",
        },
        {
            bank: "Loan Agreement",
            amount:
                "The NBFC will send you a loan agreement, read it and sign",
        },
        {
            bank: "Electronic Clearing Service (ECS) Mandate",
            amount:
                "Fill and sign ECS mandate forms; submit copies to NBFC and your bank",
        },
        {
            bank: "Request Disbursement",
            amount:
                "After confirming your university fee schedule and details, submit a formal disbursement request to the NBFC",
        },
        {
            bank: "Disbursement  ",
            amount:
                "The NBFC disburses the approved amount usually within 5 – 6 days directly to your university, your account, or via a forex partner for international studies",
        },

    ];
    return (
        <div className="flex flex-col gap-6 justify-center px-4 md:px-10 lg:px-20  ">
            <h2 className="md:text-xl lg:text-2xl text-base   font-bold text-center">
                How Government Banks   <span className="text-gradient">Disburse Education Loans</span>
            </h2>
            <p className="md:text-sm text-xs  font-light">
                Indian public sector banks have a well-planned process of disbursement of education loans, which consists of a series of steps, from application to ultimate transfer of funds. The following is the step-by-step narrative of the process:
            </p>
            <div className=" overflow-auto max-w-[1070px] mx-auto  w-full">
                <TableContainer component={Paper} className="!rounded-none">
                    <Table sx={{ minWidth: 650 }} aria-label="loan comparison table">
                        <TableHead>
                            <TableRow
                                sx={{ backgroundColor: "#640075", border: "1px solid black" }}
                            >
                                {["Step ", "Details "].map((header, index) => (
                                    <TableCell
                                        key={index}
                                        sx={{
                                            color: "#fff",
                                            fontWeight: "bold",
                                            border: "1px solid black",
                                        }}
                                        className="w-1/3 text-xs md:text-sm"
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
            <h2 className="md:text-xl lg:text-2xl text-base   font-bold text-center mt-6">
                Education Loan Disbursement     <span className="text-gradient">Process in Private Sector Banks</span>
            </h2>
            <div className=" overflow-auto max-w-[1070px] mx-auto  w-full">
                <TableContainer component={Paper} className="!rounded-none">
                    <Table sx={{ minWidth: 650 }} aria-label="loan comparison table">
                        <TableHead>
                            <TableRow
                                sx={{ backgroundColor: "#640075", border: "1px solid black" }}
                            >
                                {["Step ", "Details "].map((header, index) => (
                                    <TableCell
                                        key={index}
                                        sx={{
                                            color: "#fff",
                                            fontWeight: "bold",
                                            border: "1px solid black",
                                        }}
                                        className="w-1/3 text-xs md:text-sm"
                                    >
                                        {header}
                                    </TableCell>
                                ))}
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {table4Data.map((row, index) => (
                                <TableRow
                                    key={index}
                                    sx={{
                                        backgroundColor: index % 2 === 0 ? "#FFFFFF" : "#EFE5FF",
                                    }}
                                >
                                    <TableCell
                                        sx={{ fontWeight: "bold", border: "1px solid black" }} className="text-xs md:text-sm"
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
            <h2 className="md:text-xl lg:text-2xl text-base   font-bold text-center mt-6">
                Disbursement Procedure in      <span className="text-gradient">NBFCs for Education Loans</span>
            </h2>
            <p className="md:text-sm text-xs  font-light">It is important to know about the education loan disbursal process with NBFCs, such as the Avanse education loan disbursal process and the Auxilo education loan disbursal process. The process of education loan disbursement is relatively less complicated. Below is a summary:</p>
            <div className=" overflow-auto max-w-[1070px] mx-auto  w-full">
                <TableContainer component={Paper} className="!rounded-none">
                    <Table sx={{ minWidth: 650 }} aria-label="loan comparison table">
                        <TableHead>
                            <TableRow
                                sx={{ backgroundColor: "#640075", border: "1px solid black" }}
                            >
                                {["Step ", "Details "].map((header, index) => (
                                    <TableCell
                                        key={index}
                                        sx={{
                                            color: "#fff",
                                            fontWeight: "bold",
                                            border: "1px solid black",
                                        }}
                                        className="w-1/3 text-xs md:text-sm"
                                    >
                                        {header}
                                    </TableCell>
                                ))}
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {table5Data.map((row, index) => (
                                <TableRow
                                    key={index}
                                    sx={{
                                        backgroundColor: index % 2 === 0 ? "#FFFFFF" : "#EFE5FF",
                                    }}
                                >
                                    <TableCell
                                        sx={{ fontWeight: "bold", border: "1px solid black" }} className="text-xs md:text-sm"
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
        </div>
    );
};

export default HowGovernment;