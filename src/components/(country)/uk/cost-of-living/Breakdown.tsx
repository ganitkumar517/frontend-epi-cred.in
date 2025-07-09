import React from 'react'
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import {
    Table, TableBody, TableCell, TableContainer,
    TableHead, TableRow, Paper
} from '@mui/material';
import CTAButton from '@/components/services/scholarship/(country-scholarships)/common/CTAButton';

const BreakDown = () => {
    const accommodationTable = [
        { type: 'University residence ', aud: 'INR 80,000	 ', inr: 'INR 60,000 ' },
        { type: 'Private housing ', aud: 'INR 92,000	 ', inr: 'INR 55,000 ' },
    ];

    return (
        <div className='flex flex-col gap-6 lg:px-20 md:px-10 px-4 '>
            {/* Accommodation Section */}
            <h3 className='md:text-base lg:text-xl text-sm font-bold py-4 text-[#02347d]'>Accommodation Costs in the UK </h3>
            <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6  p-3 '>
                <div className="grid grid-cols-1  gap-4">
                    {[
                        <p><strong>On-Campus :</strong> Choosing on-campus is a good option for students because of numerous benefits like easy access to resources, social interaction, and convenience, etc. </p>,
                        <p><strong>Off-Campus :</strong> Can be cheaper when shared with other students but requires more personal management. </p>
                    ].map((text, index) => (
                        <div key={index} className="flex items-start md:gap-4 gap-2">
                            <CheckCircleIcon className="text-[#0066FF] md:w-5 md:h-5 w-4 h-4" />
                            <p className="md:text-sm text-xs">{text}</p>
                        </div>
                    ))}
                </div>
                <div className="w-full overflow-x-auto  max-w-[1280px]   mx-auto mt-6">
                    <TableContainer component={Paper} className='!rounded-none'>
                        <Table sx={{ minWidth: 650, border: '1px solid black' }} aria-label="accommodation table">
                            <TableHead>
                                <TableRow sx={{ backgroundColor: '#640075' }}>
                                    {['Type of residence', 'Metro Cities (Monthly Expense) ', 'Suburban Cities (Monthly Expense) '].map(
                                        (header, index) => (
                                            <TableCell key={index} sx={{ color: '#fff', fontWeight: 'bold', border: '1px solid black', textAlign: 'center' }} className='w-1/3 md:text-sm text-xs'>
                                                {header}
                                            </TableCell>
                                        )
                                    )}
                                </TableRow>
                            </TableHead>
                            <TableBody>
                                {accommodationTable.map((row, index) => (
                                    <TableRow
                                        key={index}
                                        sx={{ backgroundColor: index % 2 === 0 ? '#FFFFFF' : '#EFE5FF' }}
                                    >
                                        <TableCell sx={{ fontWeight: 'bold', border: '1px solid black' }} className='md:text-sm text-xs'>{row.type}</TableCell>
                                        <TableCell sx={{ border: '1px solid black' }} className='md:text-sm text-xs'>{row.aud}</TableCell>
                                        <TableCell sx={{ border: '1px solid black' }} className='md:text-sm text-xs'>{row.inr}</TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </TableContainer>
                </div>
            </div>

            {/* Food & Groceries Section */}
            <h3 className='md:text-base lg:text-xl text-sm font-bold py-4 text-[#02347d]'>Food & Groceries</h3>
            <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6  p-3 '>
                <p className="md:text-sm text-xs py-3">Food is a necessity for human beings. For international students, there are different options for food availability, either the university meal (mess option), cooking at home, or eating out. It depends on the students which one is more suitable for them and the choice of preferences. Generally, cooking at home is a much cheaper option than the other option and eating out may increase the cost of living.</p>
                <div className="grid grid-cols-1  gap-4">
                    {[
                        <p><strong>University Meal Plans (optional):</strong> ~£150/month</p>,
                        <p><strong>Cooking at home:</strong> Saves money and offers dietary flexibility. </p>,
                        <p><strong>Eating Out Frequently:</strong> Adds up quickly (~£10–£15 per meal) .</p>,
                    ].map((text, index) => (
                        <div key={index} className="flex items-start md:gap-4 gap-2">
                            <CheckCircleIcon className="text-[#0066FF] md:w-5 md:h-5 w-4 h-4" />
                            <p className="md:text-sm text-xs">{text}</p>
                        </div>
                    ))}
                </div>
                <p className="md:text-sm text-xs py-2"><strong>TIPS:</strong> Shopping at ALDI or local Indian stores helps stretch your money. Plus, cooking with your flatmates is a great way to bond.</p>
            </div>


            {/* Travel and Daily Transport Section */}
            <h3 className='md:text-base lg:text-xl text-sm font-bold py-4 text-[#02347d]'>Transportation </h3>
            <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6  p-3 '>
                <p className="md:text-sm text-xs py-3">The transportation system is quite developed in the UK. Generally, students prefer public transport because not only is it cheaper, but the government also offers a monthly subscription card for students, available with great discounts. </p>
                <div className="grid grid-cols-1  gap-4">
                    {[
                        <p><strong>Public Transport:</strong> Monthly travel cards range from £30–£90 depending on the city.</p>,
                        <p><strong>Student Discounts:</strong> Available on buses, trains (via 16–25 Railcard), and underground. </p>,
                        <p><strong>Owning a Car:</strong> Not recommended due to insurance, maintenance, parking, and congestion charges. </p>
                    ].map((text, index) => (
                        <div key={index} className="flex items-start md:gap-4 gap-2">
                            <CheckCircleIcon className="text-[#0066FF] md:w-5 md:h-5 w-4 h-4" />
                            <p className="md:text-sm text-xs">{text}</p>
                        </div>
                    ))}
                </div>
            </div>

            {/* Utilities & Other Bills Section */}
            <h3 className='md:text-base lg:text-xl text-sm font-bold py-4 text-[#02347d]'>Utilities and Internet </h3>
            <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6  p-3 '>
                <p className="md:text-sm text-xs py-2">The transportation system is quite developed in the UK. Generally, students prefer public transport because not only is it cheaper, but the government also offers a monthly subscription card for students, available with great discounts. </p>
                <div className="grid grid-cols-1  gap-4">
                    {[
                        <p><strong> On-Campus:</strong> On-campus accommodation is a cost-effective option, as it eliminates the hassle of managing separate utility bills. Universities like Oxford, Edinburgh, Cambridge, etc. in the United Kingdom, provide basic essential utilities such as internet, water, and electricity within their on-campus accommodation. Since these services are generally included in the rent, students can focus on their studies without worrying about arranging and paying for each utility individually. </p>,
                        <div>
                            <p><strong>Off-Campus:</strong> Expect to pay £100–£150 per month for: </p>
                            <ul className="list-disc pl-6 text-justify md:text-sm text-xs space-y-1 py-3">
                                <li>Electricity</li>
                                <li>internet</li>
                                <li>Water</li>
                                <li>Gas</li>
                            </ul>
                        </div>

                    ].map((text, index) => (
                        <div key={index} className="flex items-start md:gap-4 gap-2">
                            <CheckCircleIcon className="text-[#0066FF] md:w-5 md:h-5 w-4 h-4" />
                            <p className="md:text-sm text-xs">{text}</p>
                        </div>
                    ))}
                </div>

            </div>

        </div>
    )
}

export default BreakDown