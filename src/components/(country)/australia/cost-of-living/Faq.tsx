import FaqAccordion from '../../../services/common/FaqServices';
import { Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from '@mui/material';
import React from 'react';

const expenseData = [
    { category: 'Housing & Utilities', aud: 'AUD 1,200 – 2,000', inr: '₹67,200 – ₹1,12,000' },
    { category: 'Public Transport', aud: 'AUD 150 – 200', inr: '₹8,400 – ₹11,200' },
    { category: 'Private Transport', aud: 'AUD 2,600/month (annual avg.)', inr: '₹1,45,600' },
    { category: 'Food & Groceries', aud: 'AUD 300 – 600', inr: '₹16,800 – ₹33,600' },
    { category: 'Clothing & Shoes', aud: 'AUD 150 – 250', inr: '₹8,400 – ₹14,000' },
    { category: 'Entertainment', aud: 'AUD 100 – 200', inr: '₹5,600 – ₹11,200' },
    { category: 'Personal Care & Hygiene', aud: 'AUD 60 – 100', inr: '₹3,360 – ₹5,600' },
    { category: 'Health Insurance (OSHC)', aud: 'AUD 45 – 60', inr: '₹2,520 – ₹3,360' },
    { category: 'Miscellaneous', aud: 'AUD 100 – 200', inr: '₹5,600 – ₹11,200' },
];

const TableAustraliaExpenses = () => (
    <div className="w-full overflow-x-auto max-w-[1280px] mx-auto my-4">
        <TableContainer component={Paper} className='!rounded-none'>
            <Table sx={{ minWidth: 650, border: '1px solid #640075' }}>
                <TableHead>
                    <TableRow sx={{ backgroundColor: '#640075' }}>
                        <TableCell sx={{ color: 'white', fontWeight: 'bold', textAlign: 'center' }} className='md:text-sm text-xs'>Expense Category</TableCell>
                        <TableCell sx={{ color: 'white', fontWeight: 'bold', textAlign: 'center' }} className='md:text-sm text-xs'>Approx. Monthly Cost (AUD)</TableCell>
                        <TableCell sx={{ color: 'white', fontWeight: 'bold', textAlign: 'center' }} className='md:text-sm text-xs'>Approx. Monthly Cost (INR)</TableCell>
                    </TableRow>
                </TableHead>
                <TableBody>
                    {expenseData.map((row, index) => (
                        <TableRow key={row.category} sx={{ backgroundColor: index % 2 === 0 ? '#FFFFFF' : '#EFE5FF' }}>
                            <TableCell sx={{ fontWeight: 'bold', border: '1px solid black' }} className='md:text-sm text-xs'>{row.category}</TableCell>
                            <TableCell sx={{ border: '1px solid black', textAlign: 'center' }} className='md:text-sm text-xs'>{row.aud}</TableCell>
                            <TableCell sx={{ border: '1px solid black', textAlign: 'center' }} className='md:text-sm text-xs'>{row.inr}</TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </TableContainer>
    </div>
);

const faqAustralia = [
    {
        question: 'What are the tips to manage the cost of living in Australia?',
        answer: (
            <>
                Here are some tips to manage the cost of living in Australia:
                <ul className="list-disc ml-6 mt-2">
                    <li>Make your own budget plan every month.</li>
                    <li>Cook at home to minimize your spending in restaurants and cafes.</li>
                    <li>Use student discount offers to buy stationery and other utility items.</li>
                    <li>Save money for overspending activities like entertainment, using your vehicle, etc.</li>
                </ul>
            </>
        ),
    },
    {
        question: 'Can I get an education loan for higher education in Australia?',
        answer: (
            <>
                Yes, education loans are easily available for higher education. Here is the list of lenders and check out EpiCred to ease the Education loan process and get expert guidance.
            </>
        ),
    },
    {
        question: 'Is health insurance mandatory for international students?',
        answer: (
            <>
                Yes, OSHC is mandatory for all international students.  </>
        ),
    },
    {
        question: 'Can I use my education loan for non-tuition costs?',
        answer: (
            <>
                Yes, if structured correctly, loans can include living expenses.  </>
        ),
    },
    {
        question: 'Which location is good for students in terms of less rent, etc?',
        answer: (
            <>
                Adelaide, Brisbane, and Perth are generally more affordable than Sydney and Melbourne.
                <TableAustraliaExpenses />
            </>
        ),
    },
];

const FaqPage = () => {
    return (
        <div className="">
            <h2 className=" text-center py-10 font-bold lg:text-2xl md:text-xl text-base relative">
                Frequently Asked
                <h2 className="text-gradient ml-2 lg:inline xl:inline md:inline">Questions</h2>
            </h2>
            <FaqAccordion data={faqAustralia} />
        </div>
    );
};

export default FaqPage;
