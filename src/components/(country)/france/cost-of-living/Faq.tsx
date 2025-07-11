import FaqAccordion from '../../../services/common/FaqServices';
import { Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from '@mui/material';
import React from 'react';

const costOfLivingData = [
    { costType: 'Rental for 1 1-bedroom apartment', amountEUR: '€605 – €768', amountINR: '₹56,150.66 – ₹71,278.85' },
    { costType: 'Basic Utilities (Electricity, Water, etc.)', amountEUR: '€188.45', amountINR: '₹17,490.23' },
    { costType: 'Monthly Pass (Transport)', amountEUR: '€62', amountINR: '₹5,754.28' },
    { costType: 'Telephone, Internet, etc.', amountEUR: '€52.95', amountINR: '₹4,914.34' },
    { costType: 'Recreation', amountEUR: '€50', amountINR: '₹4,640.55' },
    { costType: 'Food and Drink', amountEUR: '€145', amountINR: '₹13,457.60' },
    { costType: 'Monthly Average Spend', amountEUR: '€1,184.9', amountINR: '₹1,09,971.75', isTotal: true },
];

const CostOfLivingTable = () => (
    <div className="w-full overflow-x-auto max-w-[1280px] mx-auto my-4">
        <TableContainer component={Paper} className='!rounded-none'>
            <Table sx={{ minWidth: 650, border: '1px solid #640075' }}>
                <TableHead>
                    <TableRow sx={{ backgroundColor: '#640075' }}>
                        <TableCell sx={{ color: '#fff', fontWeight: 'bold', border: '1px solid black', textAlign: 'center' }} className='md:text-sm text-xs'>Particulars</TableCell>
                        <TableCell sx={{ color: '#fff', fontWeight: 'bold', border: '1px solid black', textAlign: 'center' }} className='md:text-sm text-xs'>Average Monthly Cost (EUR)</TableCell>
                        <TableCell sx={{ color: '#fff', fontWeight: 'bold', border: '1px solid black', textAlign: 'center' }} className='md:text-sm text-xs'>Average Monthly Cost (INR)</TableCell>
                    </TableRow>
                </TableHead>
                <TableBody>
                    {costOfLivingData.map((row, index) => (
                        <TableRow key={index} sx={{ backgroundColor: index % 2 === 0 ? '#FFFFFF' : '#EFE5FF' }}>
                            <TableCell sx={{ fontWeight: row.isTotal ? 'bold' : 'normal', border: '1px solid black' }} className='md:text-sm text-xs'>{row.costType}</TableCell>
                            <TableCell sx={{ fontWeight: row.isTotal ? 'bold' : 'normal', border: '1px solid black' }} className='md:text-sm text-xs'>{row.amountEUR}</TableCell>
                            <TableCell sx={{ fontWeight: row.isTotal ? 'bold' : 'normal', border: '1px solid black' }} className='md:text-sm text-xs'>{row.amountINR}</TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </TableContainer>
    </div>
);

const faqFrance = [
    {
        question: 'How much does it cost to live in France as an international student?',
        answer: (
            <>On average, you'll need around €800 to €1,200 per month, depending on the city. Paris is more expensive, while smaller towns are generally more affordable.</>
        ),
    },
    {
        question: 'Is student housing in France affordable?',
        answer: (
            <>Yes, student housing provided by CROUS (government-funded residences) is quite budget-friendly, starting from €150 to €400 per month. Private rentals are more expensive.</>
        ),
    },
    {
        question: 'What is the cheapest city in France for students?',
        answer: (
            <>Grenoble, Nantes, Lille, and Poitiers are some of the student-friendly and relatively cheaper options compared to Paris or Lyon.</>
        ),
    },
    {
        question: 'Is health insurance covered in the living costs?',
        answer: (
            <>Yes, but it varies. Foreign students have to sign up for French social security, which is free normally, but you might still be required to top this up with a health insurance (mutuelle) that will cost approximately €20–€50/month.</>
        ),
    },
    {
        question: 'How do I cut back on expenses while studying in France?',
        answer: (
            <>
                Cook your food, apply for student discounts, share apartments or student dorms, and purchase a transport card. Utilizing free or low-priced cultural activities is of great help.
                <CostOfLivingTable />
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
            <FaqAccordion data={faqFrance} />
        </div>
    );
};

export default FaqPage;
