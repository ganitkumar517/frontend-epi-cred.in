'use client'

import Image from 'next/image'
import React, { useState } from 'react'
import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper } from '@mui/material';
import ClaimFormDialog from "@/components/trending-page/ClaimFormDialog";
import { useRouter } from 'next/navigation';

const usaTableData = [
    {
        type: 'Public Two-Year (In District)',
        tuition: '$3,990',
        room: '$9,610',
        other: '$4,030',
        total: '$17,630',
    },
    {
        type: 'Public Four Year (In State)',
        tuition: '$11,260',
        room: '$12,770',
        other: '$4,820',
        total: '$28,850',
    },
    {
        type: 'Public Four Year (Out of State)',
        tuition: '$29,150',
        room: '$12,770',
        other: '$4,820',
        total: '$46,740',
    },
    {
        type: 'Private Nonprofit Four Year',
        tuition: '$41,540',
        room: '$14,650',
        other: '$5,270',
        total: '$61,460',
    },
];

const canadaTableData = [
    { type: 'Undergraduate (Avg.)', cost: 'CAD$29,714/year', notes: 'Equivalent to USD$22,500' },
    { type: 'Humanities', cost: 'CAD$5,542/year', notes: 'Among the cheapest' },
    { type: 'Dentistry', cost: 'CAD$21,717/year', notes: 'One of the most expensive' },
    { type: 'Medicine', cost: 'CAD$14,162/year', notes: 'Lower than national average' },
    { type: 'Business & Management', cost: 'CAD$6,827/year', notes: 'Lower than national average' },
    { type: 'Postgraduate (Avg.)', cost: 'CAD$17,744/year', notes: 'Equivalent to USD$13,437' },
    { type: 'Regular MBA', cost: 'CAD$27,397/year', notes: 'Equivalent to USD$20,747' },
    { type: 'Executive MBA', cost: 'CAD$56,328/year', notes: 'Equivalent to USD$42,657' },
];

const ukTableData = [
    { type: 'International UG Tuition (min)', amount: '£10,000/year', inr: '₹1,050,000' },
    { type: 'International UG Tuition (medical)', amount: '£38,000/year', inr: '₹3,990,000' },
    { type: 'International PG Tuition (classroom)', amount: '£51,360/year', inr: '₹5,392,800' },
    { type: 'International PG Tuition (lab)', amount: '£7,500/year', inr: '₹787,500' },
    { type: 'Total Average Cost (Tuition + Living)', amount: '£22,200/year', inr: '₹2,331,000' },
    { type: 'Living Expenses Outside London (visa req.)', amount: '£1,023/month – £12,276/year', inr: '₹1,289,980' },
    { type: 'Living Expenses in London (visa req.)', amount: '£1,334/month – £16,008/year', inr: '₹1,680,840' },
    { type: 'Rent - Average (UK)', amount: '£148/week – ~£640/month', inr: '₹67,200/month' },
    { type: 'Rent - London', amount: '£185/week', inr: '₹77,700/month' },
    { type: 'Bills & Utilities', amount: '£70/month', inr: '₹7,350' },
    { type: 'Food (Groceries) Weekly', amount: '£30/month', inr: '₹12,600/month' },
    { type: 'Books & Course Materials', amount: '£30/month', inr: '₹3,150' },
];

const australiaTableData = [
    { type: 'Undergraduate Degree (per year)', amount: 'AUD20,000 - AUD45,000', inr: '₹13,68,000 - ₹30,78,000' },
    { type: 'Postgraduate Degree (per year)', amount: 'AUD22,000 - AUD50,000', inr: '₹15,09,000 - ₹34,20,000' },
    { type: 'Doctoral Degree (per year)', amount: 'AUD20,000 - AUD42,000', inr: '₹13,68,000 - ₹28,72,800' },
    { type: 'Bachelor of Arts (ANU)', amount: 'AUD42,560', inr: '₹29,13,504' },
    { type: 'Bachelor of Science/Medical Science (ANU)', amount: 'AUD47,940', inr: '₹32,79,456' },
    { type: 'Graduate Programs (ANU)', amount: 'AUD45,360 - AUD47,940', inr: '₹31,03,584 - ₹32,79,456' },
    { type: 'PhD Program (ANU)', amount: 'From AUD39,870', inr: '₹27,27,108' },
    { type: 'Doctor of Medicine and Surgery (ANU)', amount: 'AUD85,120', inr: '₹58,28,208' },
    { type: 'Graduate Course (University of Melbourne)', amount: 'AUD20,800 - AUD77,344', inr: '₹14,22,720 - ₹52,92,729' },
    { type: 'Living Costs (1 year minimum requirement)', amount: 'AUD21,041', inr: '₹14,39,204' },
    { type: 'Accommodation (weekly)', amount: 'AUD90 - AUD440', inr: '₹6,156 - ₹30,096' },
    { type: 'Minimum Weekly Living Expense Total', amount: 'AUD425', inr: '₹29,070' },
];

const germanyTableData = [
    { studyLevel: 'Undergraduate', annualTuitionFees: 'NZD22,000 - 32,000', notes: 'Higher for subjects like medicine and veterinary science' },
    { studyLevel: 'Postgraduate (Masters)', annualTuitionFees: 'NZD26,000 - 37,000', notes: '' },
    { studyLevel: 'PhD', annualTuitionFees: 'NZD6,500 - 9,000', notes: 'Same fees as domestic students in most fields' },
]
const NewZealandTableData = [
    { item: 'Utilities', costPerWeek: 'NZD23' },
    { item: 'Internet', costPerWeek: 'NZD8' },
    { item: 'Food', costPerWeek: 'NZD120' },
    { item: 'Insurance', costPerWeek: 'NZD8' },
    { item: 'Transport', costPerWeek: 'NZD25' },
    { item: 'Mobile Phone Plan', costPerWeek: 'NZD10' },
];

function RenderTable({ columns, rows, color }: { columns: string[], rows: any[], color: string }) {

    return (
        <TableContainer component={Paper} className='!rounded-none '>
            <Table sx={{ minWidth: 650 }}>
                <TableHead>
                    <TableRow sx={{ backgroundColor: color, border: '1px solid black' }}>
                        {columns.map((header, idx) => (
                            <TableCell
                                key={idx}
                                sx={{ color: '#fff', fontWeight: 'bold', border: '1px solid black', textAlign: 'center' }}
                                className='md:text-sm text-xs'
                            >
                                {header}
                            </TableCell>
                        ))}
                    </TableRow>
                </TableHead>
                <TableBody>
                    {rows.map((row, idx) => (
                        <TableRow key={idx} sx={{ backgroundColor: idx % 2 === 0 ? '#FFFFFF' : '#EFE5FF' }}>
                            {Object.values(row).map((cell, cidx) => (
                                <TableCell
                                    key={cidx}
                                    sx={{
                                        border: '1px solid black',
                                        fontWeight: cidx === 0 ? 'bold' : undefined
                                    }}
                                    className={`md:text-sm text-xs${cidx === 0 ? ' font-bold' : ''}`}
                                >
                                    {String(cell)}
                                </TableCell>
                            ))}
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </TableContainer>
    );
}

const AbroadCost = () => {
    const [isDialogOpen, setIsDialogOpen] = useState(false);
    const router = useRouter();

    const handleTalkToExpert = () => {
        setIsDialogOpen(true);
    };

    const handleFormClose = () => {
        setIsDialogOpen(false);
    };

    return (
        <div className='flex flex-col gap-6 '>

            {/* Existing Section */}
            <h2 className="md:text-xl lg:text-2xl text-base  font-bold text-center">
                What to Look for  <span className="text-gradient">While Comparing Education Loan?  </span>
            </h2>
            <p className="md:text-sm text-xs  font-light">
                Understanding these top features can help you make an informed decision:
            </p>
            {/* USA Table */}
            <h3 className="md:text-xl  text-base font-bold text-left  text-[#02347d]">USA</h3>
            <RenderTable
                columns={["Institution Type", "Tuition & Fees", "Room & Board", "Other Expenses", "Total Estimated Budget"]}
                rows={usaTableData.map(row => ({ type: row.type, tuition: row.tuition, room: row.room, other: row.other, total: row.total }))}
                color="#640075"
            />
            {/* Canada Table */}
            <h3 className="md:text-xl  text-base font-bold text-left text-[#02347d]">Canada</h3>
            <RenderTable
                columns={["Tuition Fees", "Cost (in CAD)", "Notes"]}
                rows={canadaTableData.map(row => ({ type: row.type, cost: row.cost, notes: row.notes }))}
                color="#640075"
            />
            {/* UK Table */}
            <h3 className="md:text-xl  text-base font-bold text-left  text-[#02347d]">UK</h3>
            <RenderTable
                columns={["Cost Type", "Amount (£)", "Amount (INR)"]}
                rows={ukTableData.map(row => ({ type: row.type, amount: row.amount, inr: row.inr }))}
                color="#640075"
            />
            {/* <h3 className="md:text-xl  text-base font-bold text-left  text-[#02347d]">Australia</h3>
            <RenderTable
                columns={["Type", "Amount (AUD)", "Amount (INR)"]}
                rows={australiaTableData.map(row => ({ type: row.type, amount: row.amount, inr: row.inr }))}
                color="#640075"
            />
            <h3 className="md:text-xl  text-base font-bold text-left  text-[#02347d]">New Zealand</h3>
            <p className='md:text-sm text-xs text-center font-light'>Tuition Fee</p>
            <RenderTable
                columns={["Study Level", "Annual Tuition Fees (NZD)", "Notes"]}
                rows={germanyTableData.map(row => ({ studyLevel: row.studyLevel, annualTuitionFees: row.annualTuitionFees, notes: row.notes }))}
                color="#640075"
            />
            <p className='md:text-sm text-xs text-center font-light'>Living Expenses (Estimated) </p>
            <RenderTable
                columns={["Item", "Cost Per Week (NZD)"]}
                rows={NewZealandTableData.map(row => ({ item: row.item, costPerWeek: row.costPerWeek }))}
                color="#640075"
            /> */}

            <p className="md:text-sm text-xs  font-light">Remember that these numbers are general estimates. Your actual costs depend on factors like the program, location, accommodation, and lifestyle.</p>
            <div className='flex flex-col lg:flex-row justify-between items-center gap-6 lg:gap-0 px-4 md:px-6 bg-[#02347D] text-white rounded-3xl py-8 md:py-10 '>
                <p className='md:text-sm text-xs font-light  max-w-full  w-full text-center md:text-left'>
                    Want an exact estimate based on your profile?
                </p>

                <button onClick={() => router.push('/cost-of-studying-abroad')} className='bg-white text-black w-full text-xs md:text-sm md:w-[600px] py-2  rounded-lg'>
                    <p
                        className='font-bold text-center text-gradient text-xs md:text-sm'

                    >
                        Use the EpiCred Cost of Studying Abroad Calculator
                    </p>
                </button>
            </div>
            <ClaimFormDialog
                isShow={isDialogOpen}
                onClose={handleFormClose}
                prize='Education Loan'
                onClickName="lenders Education Loan"
            />
        </div >
    );
};

export default AbroadCost;
