import React from 'react'
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

const Reasons = () => {
    return (
        <div className='flex flex-col gap-6  '>
            <h2 className='md:text-xl lg:text-2xl text-base   font-bold text-center  '>
                Here are the top 5 reasons why of  <span className='text-gradient'> cost of living tool is best for students </span>
            </h2>
            <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6  p-3 '>
                <div className="grid grid-cols-1  gap-4">
                    {[
                        <p>
                            <strong> Real data-driven insights:</strong> Our team researches current expenses to create reliable cost estimates for the students.
                        </p>,
                        <p>
                            <strong>Student-specific option:</strong> The tool provides student-oriented options like accommodation type, transportation type etc, which are usually not available in other applications.
                        </p>,
                        <p>
                            <strong> Simple and user-friendly:</strong> This tool is super easy to use and, with simple steps, gives efficient results.
                        </p>,
                        <p>
                            <strong>Free Tool:</strong> The cost-of-living tool is based on a web-based tool, which is free for everyone and provides customized results.
                        </p>,
                        <p>
                            <strong> Pre-Planner tool:</strong> This tool helps students to pre-plan their journey to study within minutes.
                        </p>,
                    ].map((text, index) => (
                        <div key={index} className="flex items-start md:gap-4 gap-2">
                            <CheckCircleIcon className="text-[#0066FF] md:w-5 md:h-5 w-4 h-4" />
                            <p className="md:text-sm text-xs">{text}</p>
                        </div>
                    ))}
                </div>
            </div>
            <p className='md:text-sm text-xs font-light '>Every aspirant who dreams of studying abroad faces this issue while shifting or deciding the colleges and universities. With this smart tool of EpiCred, the cost-of-living comparison process becomes super easy and simple. Now you are ready to plan your journey in any country and any place with this smart tool for cost-of-living comparison, where you can easily check out the real data-based analysis of cost-of-living comparison. EpiCred delivers fast, clear, and actionable insights. </p>
            <p className='md:text-sm text-xs font-light '>Now it's time to Take the next step in your study abroad journey. Try EpiCred today and find the best and most suitable college for you.</p>
        </div>
    )
}

export default Reasons