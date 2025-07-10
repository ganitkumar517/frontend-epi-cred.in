import FaqAccordion from '../../../services/common/FaqServices';
import { Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from '@mui/material';
import React from 'react';

const usCitiesData = [
    {
        category: 'BIG CITIES',
        rows: [
            { city: 'New York', usd: 'USD 3,300', inr: '2,82,039 INR' },
            { city: 'California', usd: 'USD 4,000', inr: '3,41,952 INR' },
            { city: 'Boston', usd: 'USD 3,316', inr: '2,83,478 INR' },
            { city: 'San Francisco', usd: 'USD 4,000', inr: '3,41,952 INR' },
        ],
    },
    {
        category: 'TOWNS AND RURAL / SUBURBAN CITIES',
        rows: [
            { city: 'Atlanta', usd: 'USD 2,200', inr: '1,88,074 INR' },
            { city: 'New Orleans', usd: 'USD 2,000', inr: '1,70,976 INR' },
            { city: 'Texas', usd: 'USD 2,000', inr: '1,70,976 INR' },
            { city: 'Seattle', usd: 'USD 2,500', inr: '1,70,976 INR' },
        ],
    },
];

const accommodationData = [
    {
        category: 'On-Campus Stay',
        rows: [
            { type: 'Public Colleges', cost: 'USD 1,100 per year', inr: '94,000 INR' },
            { type: 'Private College', cost: 'USD 9,800 per year', inr: '8,37,784 INR' },
        ],
    },
    {
        category: 'Off-Campus Stay',
        rows: [
            { type: 'Shared Apartment', cost: 'USD 450 per month', inr: '38,000 INR' },
            { type: '1 BHK In Rural Areas', cost: 'USD 500 per month', inr: '42,000 INR' },
            { type: '1 BHK In Urban Areas', cost: 'USD 3,500 per month', inr: '2,99,208 INR' },
        ],
    },
];

const TableUSCities = () => (
    <div className="w-full overflow-x-auto max-w-[1280px] mx-auto my-4">
        <TableContainer component={Paper} className='!rounded-none'>
            <Table sx={{ minWidth: 650, border: '1px solid #640075' }}>
                <TableHead>
                    <TableRow sx={{ backgroundColor: '#640075' }}>
                        <TableCell sx={{ color: 'white', fontWeight: 'bold', textAlign: 'center' }} className='md:text-sm text-xs'>City</TableCell>
                        <TableCell sx={{ color: 'white', fontWeight: 'bold', textAlign: 'center' }} className='md:text-sm text-xs'>Average Monthly cost of Living (USD)</TableCell>
                        <TableCell sx={{ color: 'white', fontWeight: 'bold', textAlign: 'center' }} className='md:text-sm text-xs'>In Rupees</TableCell>
                    </TableRow>
                </TableHead>
                <TableBody>
                    {usCitiesData.map((section) => (
                        <React.Fragment key={section.category}>
                            <TableRow>
                                <TableCell colSpan={3} sx={{ backgroundColor: '#640075', color: 'white', fontWeight: 'bold', textAlign: 'center', border: '1px solid black' }}>
                                    {section.category}
                                </TableCell>
                            </TableRow>
                            {section.rows.map((row, index) => (
                                <TableRow key={row.city} sx={{ backgroundColor: index % 2 === 0 ? '#FFFFFF' : '#EFE5FF' }}>
                                    <TableCell sx={{ fontWeight: 'bold', border: '1px solid black' }} className='md:text-sm text-xs'>{row.city}</TableCell>
                                    <TableCell sx={{ border: '1px solid black', textAlign: 'center' }} className='md:text-sm text-xs'>{row.usd}</TableCell>
                                    <TableCell sx={{ border: '1px solid black', textAlign: 'center' }} className='md:text-sm text-xs'>{row.inr}</TableCell>
                                </TableRow>
                            ))}
                        </React.Fragment>
                    ))}
                </TableBody>
            </Table>
        </TableContainer>
    </div>
);

const TableAccommodation = () => (
    <div className="w-full overflow-x-auto max-w-[1280px] mx-auto my-4">
        <TableContainer component={Paper} className='!rounded-none'>
            <Table sx={{ minWidth: 650, border: '1px solid #640075' }}>
                <TableHead>
                    <TableRow sx={{ backgroundColor: '#640075' }}>
                        <TableCell sx={{ color: 'white', fontWeight: 'bold', textAlign: 'center' }}>Accommodation Type</TableCell>
                        <TableCell sx={{ color: 'white', fontWeight: 'bold', textAlign: 'center' }}>Average Cost</TableCell>
                        <TableCell sx={{ color: 'white', fontWeight: 'bold', textAlign: 'center' }}>In Rupees</TableCell>
                    </TableRow>
                </TableHead>
                <TableBody>
                    {accommodationData.map((section) => (
                        <React.Fragment key={section.category}>
                            <TableRow>
                                <TableCell colSpan={3} sx={{ backgroundColor: '#640075', color: 'white', fontWeight: 'bold', textAlign: 'center', border: '1px solid black' }}>
                                    {section.category}
                                </TableCell>
                            </TableRow>
                            {section.rows.map((row, index) => (
                                <TableRow key={row.type} sx={{ backgroundColor: index % 2 === 0 ? '#FFFFFF' : '#EFE5FF' }}>
                                    <TableCell sx={{ fontWeight: 'bold', border: '1px solid black' }}>{row.type}</TableCell>
                                    <TableCell sx={{ border: '1px solid black', textAlign: 'center' }}>{row.cost}</TableCell>
                                    <TableCell sx={{ border: '1px solid black', textAlign: 'center' }}>{row.inr}</TableCell>
                                </TableRow>
                            ))}
                        </React.Fragment>
                    ))}
                </TableBody>
            </Table>
        </TableContainer>
    </div>
);

const faqProdigy = [
    {
        question: 'What are the top 5 Health insurance plans for international students in the USA?',
        answer: (
            <>
                Here are the top 5 Health insurance plans for international students in the USA:
                <ul className="list-disc ml-6 mt-2">
                    <li>Patriot Exchange Program</li>
                    <li>ExchangeGuard</li>
                    <li>Student Health Advantages</li>
                    <li>Student Secure</li>
                    <li>Navigator Student</li>
                </ul>
            </>
        ),
    },
    {
        question: 'Which is the cheapest accommodation for international students in the USA?',
        answer: (
            <>
                <b>On-campus vs. off-campus housing:</b>
                <ul className="list-disc ml-6 mt-2">
                    <li><b>On-campus accommodation</b> is where the college offers a hostel or dormitory to students. Sometimes the on-campus is near the college, or sometimes it's far away from the college.</li>
                    <li><b>Off-Campus Accommodation</b> is generally a PG, home, or apartment, depending on the student's preference. In the USA, apartments and other home-stay leases are generally for 12 months plus security, so it's quite an expensive investment compared to on-campus.</li>
                </ul>
            </>
        ),
    },
    {
        question: 'Which U.S. cities are more affordable for students?',
        answer: (
            <>
                Some student-friendly and relatively affordable cities<br />
                Here is the comparison list of the cost of living
                <TableUSCities />
            </>
        ),
    },
    {
        question: 'What factors affect a student\'s cost of living in the USA?',
        answer: (
            <>
                Key factors affecting a student's cost of living in the USA are:
                <ul className="list-disc ml-6 mt-2">
                    <li>Location (urban areas are more expensive)</li>
                    <li>Types of accommodation (shared, private, on-campus, etc.)</li>
                    <li>Personal lifestyle and spending habits</li>
                    <li>Meal preferences (home-cooked vs. dining out)</li>
                    <li>Transportation mode</li>
                </ul>
            </>
        ),
    },
    {
        question: 'What is the average cost of accommodation in the USA for international students?',
        answer: (
            <>
                You can refer to the table below for a quick overview of average accommodation costs in the USA:
                <TableAccommodation />
            </>
        ),
    },
    {
        question: 'What are some practical ways to manage living costs in the USA?',
        answer: (
            <>
                Here are a few tips to manage living costs in the USA:
                <ul className="list-disc ml-6 mt-2">
                    <li>Live with roommates to split rent and utilities</li>
                    <li>Use public transport and student discount cards</li>
                    <li>Shop at local markets and cook meals</li>
                    <li>Buy a used textbook</li>
                    <li>Participate on campus events that offer free resources</li>
                </ul>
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
            <FaqAccordion data={faqProdigy} />
        </div>
    );
};

export default FaqPage;
