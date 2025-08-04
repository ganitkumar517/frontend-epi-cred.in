import React from 'react'
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

const Benefits = () => {
    return (
        <div className='flex flex-col gap-6  '>
            <h2 className='md:text-xl lg:text-2xl text-base   font-bold text-center lg:mt-6 md:mt-3 '>
                Benefits of using <span className='text-gradient'> the Cost of Living Comparison Tool </span>
            </h2>
            <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6  p-3 '>
                <div className="grid grid-cols-1  gap-4">
                    {[
                        <p>
                            <strong> User-friendly and easy to use:</strong> The tool is super easy to use and has a user-friendly UI/UX. The output comes in the form of a pie chart, which makes it easy to compare the values and different dimensions.
                        </p>,
                        <p>
                            <strong>Category-based Cost Breakdown:</strong>  The tool is divided into 7 steps. If you want to skip any of the stages, you will get a customized result. The seven categories help to understand the real value analysis in budget estimation.
                        </p>,
                        <p>
                            <strong>Smart filters:</strong> Every small subcategory of the cost of living abroad, including, you may forget, but the tool never forgets to ask, so it saves students time and helps in making better future decisions.
                        </p>,
                        <p>
                            <strong>Local currency Integration:</strong> The cost of living comparison tools are made up by experts to solve the problem of students, so it works on every prospect, even if it helps in the local currency integration. You’ll receive results in both your local currency and the destination currency, with the flexibility to convert to other currencies too.
                        </p>,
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

export default Benefits