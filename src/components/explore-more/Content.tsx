import React from 'react'
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

export default function Content({ contentData }: { contentData: any }) {
    return (
        <div className='flex flex-col gap-12'>
            <div>
                <p className='text-4xl '>{contentData.headings.heading1}</p>
                <h1 className='text-4xl font-bold text-gradient'>{contentData.headings.heading2}</h1>
            </div>
            <div className='flex flex-col gap-5'>
                {contentData.items.map((item: string, index: number) => (
                    <div key={index} className='flex gap-1'>
                        <CheckCircleIcon className='text-green-500' />
                        <p>{item}</p>
                    </div>
                ))}
            </div>
            <div className="flex sm:flex-row flex-col sm:gap-12 gap-4">
                {contentData.buttons[0] &&
                    <button type="submit" className='bg-custom-effect text-white py-3 px-6 rounded-lg font-bold' color="primary" >
                        {contentData.buttons[0]}
                    </button>
                }
                {contentData.buttons[1] &&
                    <button type="button" className='border-gradient py-3 px-6 rounded-lg'>
                        <div className='text-gradient font-bold'>
                            {contentData.buttons[1]}
                        </div>
                    </button>
                }
            </div>
        </div>
    )
}
