import React from 'react'
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import {
    Table, TableBody, TableCell, TableContainer,
    TableHead, TableRow, Paper
} from '@mui/material';
import CTAButton from '@/components/services/scholarship/(country-scholarships)/common/CTAButton';

const accommodationTable = [
    { type: 'Apartment (1 bedroom) – City Centre', cost: '1,917 CAD' },
    { type: 'Apartment (1 bedroom) – City Centre', cost: '1,613 CAD' },
];

const utilitiesTable = [
    { category: 'Rent', cost: '1,900 – 2,600' },
    { category: 'Utility Expenses', cost: '230' },
    { category: 'Tenant Insurance', cost: '30' },
    { category: 'Food & Grocery', cost: '400' },
    { category: 'Clothing & Shoe', cost: '100' },
    { category: 'Transport', cost: '105' },
    { category: 'Entertainment', cost: '100' },
    { category: 'Total Estimated Cost', cost: '2,800 – 3,500' },
];

const BreakDown = () => {
    return (
        <div className='flex flex-col gap-6 lg:px-20 md:px-10 px-4 '>
            <h2 className='md:text-xl lg:text-2xl text-base  font-bold text-center '>
                Breakdown of Key
                <span className='text-gradient'> Living Costs in Canada</span>
            </h2>
            {/* Accommodation Section */}
            <h3 className='md:text-base lg:text-xl text-sm font-bold py-4 text-[#02347d]'>Accommodation</h3>
            <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6  p-3 '>
                <p className="md:text-sm text-xs">The accommodation is the largest share of the cost of living expenses for students in Canada. The accommodation cost depends on different factors, including the type (on campus or off-campus), location (Big cities or suburban towns), and the city you live in.</p>
                <h3 className='md:text-base text-sm py-3 font-semibold'>On-campus vs. off-campus :</h3>
                <div className="grid grid-cols-1  gap-4">
                    {/* On-Campus Housing */}
                    <div className="flex items-start md:gap-4 gap-2">
                        <CheckCircleIcon className="text-[#0066FF] md:w-5 md:h-5 w-4 h-4" />
                        <div className="md:text-sm text-xs">
                            <strong>On-Campus Housing:</strong> It is offered by colleges/ Universities, and the average cost of accommodation is CAD 700 to 1,200/month.
                        </div>
                    </div>
                    {/* The top benefits of living in on-campus housing (NO ICON) */}
                    <div className="md:text-sm text-xs pl-9">
                        <strong>The top benefits of living in on-campus housing are as follows:</strong>
                        <ul className="list-disc ml-6">
                            <li>The on-campus housing options are good and convenient for students, allowing them to live near the university and save their lot of time.</li>
                            <li>The on-campus housing offers multiple things, including furnished rooms, food, a sports area, and internet.</li>
                            <li>The on-campus housing options are cheaper compared to rental and off-campus accommodation.</li>
                        </ul>
                    </div>
                    {/* Off-Campus Housing */}
                    <div className="flex items-start md:gap-4 gap-2">
                        <CheckCircleIcon className="text-[#0066FF] md:w-5 md:h-5 w-4 h-4" />
                        <div className="md:text-sm text-xs">
                            <strong>Off-Campus Housing:</strong> Students can choose a rental apartment or PGs outside the university, whose average cost varies from CAD 700 to 1,800 per month.
                        </div>
                    </div>
                    {/* The benefits of living in off-campus housing (NO ICON) */}
                    <div className="md:text-sm text-xs pl-9">
                        <strong>The benefits of living in off-campus housing include:</strong>
                        <ul className="list-disc ml-6">
                            <li>Students get spacious rooms according to their requirements.</li>
                            <li>The students get more freedom and independence.</li>
                        </ul>
                    </div>
                </div>
                <p className='md:text-sm text-xs py-3 font-semibold'>Types of accommodation:</p>
                <p className='md:text-sm text-xs py-3 font-semibold'>For international students studying in Canada, the accommodation cost depends on the choice; if you are living in on-campus accommodation, it will be cheaper as compared to off-campus. Here are some factors that depend on the type of accommodation:</p>
                <div className="w-full overflow-x-auto  max-w-[1280px]   mx-auto mt-6">
                    <TableContainer className='!rounded-none' component={Paper}>
                        <Table sx={{ minWidth: 650, border: '1px solid #640075' }}>
                            <TableHead className='!border-b-[#640075]'>
                                <TableRow sx={{ backgroundColor: '#640075' }}>
                                    <TableCell sx={{ color: 'white', fontWeight: 'bold', textAlign: 'center' }} className='w-1/2 md:text-sm text-xs'>Types of Accommodation</TableCell>
                                    <TableCell sx={{ color: 'white', fontWeight: 'bold', textAlign: 'center' }} className='w-1/2 md:text-sm text-xs'>Average Monthly Cost (CAD)</TableCell>
                                </TableRow>
                            </TableHead>
                            <TableBody>
                                {accommodationTable.map((row, idx) => (
                                    <TableRow key={idx} sx={{ backgroundColor: idx % 2 === 0 ? '#FFFFFF' : '#EFE5FF' }}>
                                        <TableCell sx={{ fontWeight: 'bold', border: '1px solid black' }} className='w-1/2 md:text-sm text-xs'>{row.type}</TableCell>
                                        <TableCell sx={{ border: '1px solid black', textAlign: 'center' }} className='w-1/2 md:text-sm text-xs'>{row.cost}</TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </TableContainer>
                </div>
            </div>
            {/* Food Cost Section */}
            <h3 className='md:text-base lg:text-xl text-sm font-bold py-4 text-[#02347d]'>Food Cost</h3>
            <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6  p-3 '>
                <p className="md:text-sm text-xs">Food is one of the essential factors of the monthly cost of living expenses, the food cost is based on the eating habits of students and their cooking choices. The food cost includes eating out habits, groceries, and essentials of food, and meal plans.</p>
                <div className="grid grid-cols-1  gap-4 mt-4">
                    {[
                        <p>
                            <strong>Meal plans:</strong> Meal plans in many universities in Canada offer on-campus meal plans included in accommodation. The average cost of a meal plan is around CAD 250 – 500/month (depending on the plan)
                        </p>,
                        <p>
                            <strong>Cooking at home:</strong> Making your food is not only a good habit, but it also saves you money. It generally requires groceries and preparing meals, and that can be budget friendly. The cost is around CAD 300–500/month.
                        </p>,
                        <p>
                            <strong>Eating Out:</strong> Regular dining at restaurants can significantly raise your food budget. A meal at a mid-range restaurant costs you around CAD 15 – 25 per meal.
                        </p>,
                    ].map((text, index) => (
                        <div key={index} className="flex items-start md:gap-4 gap-2">
                            <CheckCircleIcon className="text-[#0066FF] md:w-5 md:h-5 w-4 h-4" />
                            <div className="md:text-sm text-xs">{text}</div>
                        </div>
                    ))}
                </div>
            </div>
            {/* Transportation Section */}
            <h3 className='md:text-base lg:text-xl text-sm font-bold py-4 text-[#02347d]'>Transportation</h3>
            <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6  p-3 '>
                <p className='md:text-sm text-xs py-3'>The cost of transportation depends on the student's preference and the location of the university, far from the accommodation.</p>
                <div className="grid grid-cols-1  gap-4">
                    {[
                        <p>
                            <strong>Public:</strong> Most cities of Canada offer smooth service of public transportation of buses, trains, and subways, so if you choose the public transport, which costs around a monthly pass, CAD 90 – 150. Many Canadian provinces also offer a discount to students while using public transportation.
                        </p>,
                        <p>
                            <strong>Own Vehicle:</strong> Students choosing the vehicle, e.g., car, bike, which requires fuel, insurance, parking, and maintenance. Having your vehicle costs you around CAD 300–600+ per month.
                        </p>,
                    ].map((text, index) => (
                        <div key={index} className="flex items-start md:gap-4 gap-2">
                            <CheckCircleIcon className="text-[#0066FF] md:w-5 md:h-5 w-4 h-4" />
                            <div className="md:text-sm text-xs">{text}</div>
                        </div>
                    ))}
                </div>
                <p className='md:text-sm text-xs py-3'>It is good to choose public transport to minimize your expenses and to promote sustainability</p>
            </div>
            {/* Utilities and Internet Section */}
            <h3 className='md:text-base lg:text-xl text-sm font-bold py-4 text-[#02347d]'>Utilities and Internet</h3>
            <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6  p-3 '>
                <p className='md:text-sm text-xs pb-6'>In Canada, the off-campus housing generally does not include utilities in the accommodation. Here is the table, you can check out the monthly utility expenses.</p>
                <div className="w-full overflow-x-auto  max-w-[1280px]   mx-auto ">
                    <TableContainer className='!rounded-none' component={Paper}>
                        <Table sx={{ minWidth: 650, border: '1px solid #640075' }}>
                            <TableHead className='!border-b-[#640075]'>
                                <TableRow sx={{ backgroundColor: '#640075' }}>
                                    <TableCell sx={{ color: 'white', fontWeight: 'bold', textAlign: 'center' }} className='w-1/2 md:text-sm text-xs'>Expense Category</TableCell>
                                    <TableCell sx={{ color: 'white', fontWeight: 'bold', textAlign: 'center' }} className='w-1/2 md:text-sm text-xs'>Estimated Monthly Cost (CAD)</TableCell>
                                </TableRow>
                            </TableHead>
                            <TableBody>
                                {utilitiesTable.map((row, idx) => (
                                    <TableRow key={idx} sx={{ backgroundColor: idx % 2 === 0 ? '#FFFFFF' : '#EFE5FF' }}>
                                        <TableCell sx={{ fontWeight: 'bold', border: '1px solid black' }} className='w-1/2 md:text-sm text-xs'>{row.category}</TableCell>
                                        <TableCell sx={{ border: '1px solid black', textAlign: 'center' }} className='w-1/2 md:text-sm text-xs'>{row.cost}</TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </TableContainer>
                </div>
            </div>
        </div>
    )
}

export default BreakDown