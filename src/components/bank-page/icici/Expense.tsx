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

const Expense = () => {
    const table3Data = [
        {
            bank: "Tuition Fees",
            amount:
                "Academic charges for enrolling in a course or program at an educational institution.",
            desc: [
                "Enrollment and registration fees",
                "- Program-specific tuition",
                "- Departmental charges"
            ],
        },
        {
            bank: "Accommodation Costs",
            amount:
                "Housing-related expenses for students living on-campus or off-campus.",
            desc: [
                "Rent for dormitory, hostel, or apartment",
                "- Utilities (electricity, water, internet)",
                "- Furniture and maintenance costs"
            ],
        },
        {
            bank: "Travel and Transportation",
            amount:
                "Costs of commuting and travel, especially relevant for international or non-local students.",
            desc: [
                "Airfare (international/domestic)",
                "- Local transport (bus, metro, train)",
                "- Visa and travel insurance fees"
            ],
        },
        {
            bank: "Examination and Library Fees",
            amount:
                "Charges related to academic assessments and institutional resources.",
            desc: [
                "Exam registration fees",
                "- Library access and borrowing charges",
                "- Laboratory usage fees"
            ],
        },
        {
            bank: "Study Materials and Equipment",
            amount:
                "Costs for purchasing required books, academic tools, and technology.",
            desc: [
                "Textbooks and stationery",
                "- Laptops and tablets",
                "- Course-specific equipment or software"
            ],
        },
        {
            bank: "Project Work & Study Tours",
            amount:
                "Expenses incurred for practical projects, fieldwork, and educational trips.",
            desc: [
                "Research/project material costs",
                "- Travel and accommodation for tours",
                "- Report printing and documentation"
            ],
        },
        {
            bank: "Insurance Premium",
            amount:
                "Insurance-related charges for health and safety coverage. ",
            desc: [
                "Health and accident insurance",
                "- Emergency medical coverage",
                "- International student insurance"
            ],
        },
        {
            bank: "Other Academic Expenses",
            amount:
                "Miscellaneous costs essential for academic success and course completion. ",
            desc: [
                "Thesis printing and binding",
                "- Workshop or seminar fees",
                "- Additional coaching or classes"
            ],
        },
    ];
    return (
        <div className="flex flex-col gap-6 justify-center px-4 md:px-10 lg:px-20  ">
            <h2 className="md:text-xl lg:text-2xl text-base   font-bold text-center">
                Expenses Covered Under
                <span className="text-gradient"> Education Loans</span>
            </h2>
            <p className="md:text-sm text-xs  font-light">
                International students moving abroad have expenses other than their
                tuition fees. The education cost for studying in a foreign country
                depends on a lot of factors like accommodation costs, travel costs,
                academic material costs, and examination fees to name a few. Listed are
                a few expenses that are covered by ICICI education loan.
            </p>
            <div className=" overflow-auto max-w-[1280px]  mx-auto   w-full">
                <TableContainer component={Paper} className="!rounded-none">
                    <Table sx={{ minWidth: 650 }} aria-label="loan comparison table">
                        <TableHead>
                            <TableRow
                                sx={{ backgroundColor: "#640075", border: "1px solid black" }}
                            >
                                {["Category ", "Description ", "Examples of Expenses "].map((header, index) => (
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
                                        sx={{ fontWeight: "bold", border: "1px solid black" }} className='text-xs md:text-sm'
                                    >
                                        {row.bank}
                                    </TableCell>
                                    <TableCell sx={{ border: "1px solid black" }} className='text-xs md:text-sm'>
                                        {row.amount}
                                    </TableCell>
                                    <TableCell sx={{ border: '1px solid black' }}>
                                        <ul className="pl-4">
                                            {Array.isArray(row.desc) ? row.desc.map((item: string, idx: number) => (
                                                <li key={idx} className="md:text-sm text-xs">{item}</li>
                                            )) : <li className="md:text-sm text-xs">{row.desc}</li>}
                                        </ul>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>
            </div>
            <div className=' mt-12'>
                <div className=' flex flex-col lg:flex-row justify-between items-center gap-6 lg:gap-0 px-4 md:px-16 bg-[#02347D] text-white rounded-3xl py-8 md:py-10'>
                    <p className='md:text-sm text-xs font-light  max-w-full md:max-w-[600px] text-center md:text-left'>
                        Talk to our financial experts today to figure out all your future expenses while moving abroad.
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
        </div>
    );
};

export default Expense;
