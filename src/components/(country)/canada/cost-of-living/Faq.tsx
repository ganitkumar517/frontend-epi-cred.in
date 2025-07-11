import FaqAccordion from '../../../services/common/FaqServices';
import { Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from '@mui/material';
import React from 'react';

const locationData = [
    { city: 'Toronto', rent: '800–2500 (₹49,000—₹1,50,000)' },
    { city: 'Vancouver', rent: '900–1,400 (₹55,000—₹86,000)' },
    { city: 'Montreal', rent: '500–900 (₹31,000—₹55,000)' },
    { city: 'Ottawa', rent: '600–1,000 (₹37,000—₹61,000)' },
    { city: 'Quebec City', rent: '500–1200 (₹31,000—₹76,000)' },
];

const TableCanadaCities = () => (
    <div className="w-full overflow-x-auto max-w-[1280px] mx-auto my-4">
        <TableContainer component={Paper} className='!rounded-none'>
            <Table sx={{ minWidth: 650, border: '1px solid #640075' }}>
                <TableHead>
                    <TableRow sx={{ backgroundColor: '#640075' }}>
                        <TableCell sx={{ color: 'white', fontWeight: 'bold', textAlign: 'center' }} className='md:text-sm text-xs'>City</TableCell>
                        <TableCell sx={{ color: 'white', fontWeight: 'bold', textAlign: 'center' }} className='md:text-sm text-xs'>Average Student Rent (Monthly)(CAD)</TableCell>
                    </TableRow>
                </TableHead>
                <TableBody>
                    {locationData.map((row, index) => (
                        <TableRow key={row.city} sx={{ backgroundColor: index % 2 === 0 ? '#FFFFFF' : '#EFE5FF' }}>
                            <TableCell sx={{ fontWeight: 'bold', border: '1px solid black' }} className='md:text-sm text-xs'>{row.city}</TableCell>
                            <TableCell sx={{ border: '1px solid black', textAlign: 'center' }} className='md:text-sm text-xs'>{row.rent}</TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </TableContainer>
    </div>
);

const faqCanada = [
    {
        question: 'What is the cost of transportation per month in Canada?',
        answer: (
            <>
                <b>Transportation:</b> The cost of transportation depends on the student's preference and the location of the university, far from the accommodation.<br /><br />
                <b>Public:</b> Most cities of Canada offer smooth service of public transportation of buses, trains, and subways, so if you choose the public transport, which costs around a monthly pass, CAD 90 – 150. Many Canadian provinces also offer a discount to students while using public transportation.<br /><br />
                <b>Own Vehicle:</b> Students choosing the vehicle, e.g., car, bike, which requires fuel, insurance, parking, and maintenance. Having your vehicle costs you around CAD 300 -600+ per month. If you want to keep your budget expenses low, it is advisable to use public transport.
            </>
        ),
    },
    {
        question: 'What are some practical ways to manage living costs in the Canada?',
        answer: (
            <>
                Here are tips to manage the cost of living in Canada effectively:
                <ul className="list-disc ml-6 mt-2">
                    <li>You must choose the budget-friendly cities like Winnipeg, Moncton, Regina, etc, for the affordable cost of living in Canada. The metro cities like Toronto, Vancouver, etc, are more expensive as compared to other places.</li>
                    <li>Use used books, stationery, and second-hand furniture if needed, and always check for special student deals and discounts, and save for a surprise financial burden.</li>
                    <li>Use public transport and student discount cards.</li>
                    <li>Shop at local markets and cook meals.</li>
                </ul>
            </>
        ),
    },
    {
        question: 'What factors affect the monthly expenses of living in Canada?',
        answer: (
            <>
                The Key factors that affect the monthly expenses of living in Canada are :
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
        question: 'How much does food cost per month in Canada?',
        answer: (
            <>
                <b>Food cost</b><br />
                Food is one of the essential factors of the monthly cost of living expenses, the food cost is based on the eating habits of students and their cooking choices. The food cost includes eating out habits, groceries, and essentials of food, and meal plans.<br /><br />
                <b>Meal plan:</b> Meal plans in many universities in Canada offer on-campus meal plans included in accommodation.<br />
                <b>Cook at home:</b> Making your food is not only a good habit, but it also saves you money. It generally requires groceries and preparing meals, and that can be budget-friendly. The cost is around CAD 300-500/month.<br />
                <b>Eating Out:</b> Regular dining at restaurants can significantly raise your food budget. Eating out is also an unhealthy option for students; it's better to eat from the mess or cook at home.
            </>
        ),
    },
    {
        question: 'What is the average monthly rent for students in different cities?',
        answer: (
            <>
                Here is the list of average monthly rent for students in different cities in Canada
                <TableCanadaCities />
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
            <FaqAccordion data={faqCanada} />
        </div>
    );
};

export default FaqPage;
