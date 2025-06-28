import Image from 'next/image'
import React from 'react'
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

const Misconception = () => {


    return (
        <div className='flex flex-col justify-center gap-6 lg:px-20 md:px-10 px-4'>
            <h2 className="md:text-xl lg:text-2xl text-base   font-bold text-center">
                Misconceptions About
                <span className="text-gradient"> Margin Money</span>
            </h2>
            <p className="md:text-sm text-xs  font-light">
                There are some common misconceptions regarding margin money in education loan:
            </p>
            <div className="flex flex-col gap-6 ">
                <div className="grid grid-cols-1 gap-4 rounded-lg  p-4" style={{ background: 'linear-gradient(90deg, #F1F7FF 0%, #F6F3FF 100%)' }}>
                    {[
                        <div className="flex flex-col gap-4 w-full">
                            <p><strong className='font-bold'>It’s Always Fixed:</strong> The margin is a percentage of the loan amount, so it’s not fixed and can vary depending on the total loan and the lender.</p>
                        </div>,
                        <div className="flex flex-col gap-4">
                            <p><strong>Government Schemes Cover All Margin Money:</strong> Now, government schemes can help reduce margin money, but they don’t eliminate it entirely in all cases. Same popular schemes:</p>
                            <div className="flex  flex-col  gap-4 max-w-full md:max-w-[810px]  ">
                                <p><strong className='font-bold'>→ Vidya Lakshmi Portal:</strong> Apply to multiple banks for loans with reduced margin money. </p>
                                <p><strong className='font-bold'>→ Padho Pardesh:</strong> For minorities; offers interest subsidy and reduced upfront costs. </p>
                                <p><strong className='font-bold'>→ Dr. Ambedkar Scheme:</strong> Supports SC/ST students; may reduce margin requirements.</p>
                            </div>
                        </div>,
                        <div className="flex flex-col  w-full">
                            <p><strong className='font-bold'>Margin Money Isn’t Flexible:</strong> Many lenders offer flexibility, especially for students with strong academic backgrounds or applying to top-tier institutions.</p>
                        </div>
                    ].map((text, index) => (
                        <div key={index} className="flex items-start justify-start gap-4 font-light">
                            <CheckCircleIcon className="text-[#0066FF]  w-5 h-5" />
                            <p className="md:text-sm text-xs w-full">{text}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div >
    );
};

export default Misconception