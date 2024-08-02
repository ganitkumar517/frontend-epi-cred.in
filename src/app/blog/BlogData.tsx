'use client'
import React, { useState } from 'react'
import NavBreadcrumbs from './NavBreadCrumbs'
import SessionForm from '../home/SessionForm'
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';
import Heading from '../home/Heading';
import AddCircleOutlineIcon from '@mui/icons-material/AddCircleOutline';
import RemoveCircleOutlineIcon from '@mui/icons-material/RemoveCircleOutline';
// Static Table of Contents
const tableOfContents = [
    { id: 'section1', text: '1. Understanding The Importance Of Cost Of Living Index For Students' },
    { id: 'section2', text: '2. What Factors Contribute To The Cost Of Living Abroad?' },
    { id: 'section2-1', text: '2.1. Cost Of Accomodation' },
    { id: 'section2-2', text: '2.2. Food' },
    { id: 'section2-3', text: '2.3. Transport' },
    { id: 'section2-4', text: '2.4. Utilities' },
    { id: 'section2-5', text: '2.5. Entertainment' },
    { id: 'section2-6', text: '2.6. Health Insurance' },
    { id: 'section2-7', text: '2.7. Miscellaneous Cost' },
    { id: 'section3', text: '3. How Does A Cost Of Living Calculator Work?' },
    { id: 'section4', text: '4. Cost Of Living Based On Different Countries' },
    { id: 'section5', text: '5. What Costs Are Covered Under Education Loans?' },
    { id: 'section5-1', text: '5.1. Key Things To Remember When Applying For Education Loans' },
    { id: 'section5-1-1', text: '5.1.1. Loan Amount Limitation' },
    { id: 'section5-1-2', text: '5.1.2. Documentation Required' },
    { id: 'section5-1-3', text: '5.1.3. Disbursement Plan' },
    { id: 'section6', text: '6. Conclusion' }
]

// Static Blog Content
const blogContent = [
    { id: 'section1', title: '1. Understanding The Importance Of Cost Of Living Index For Students', content: 'Content for section 1...' },
    { id: 'section2', title: '2. What Factors Contribute To The Cost Of Living Abroad?', content: 'Content for section 2...' },
    { id: 'section2-1', title: '2.1. Cost Of Accomodation', content: 'Content for section 2-1...' },
    { id: 'section2-2', title: '2.2. Food', content: 'Content for section 2-2...' },
    { id: 'section2-3', title: '2.3 Transport', content: 'Content for section 2-3...' },
    { id: 'section2-4', title: '2.4. Utilities', content: 'Content for section 2-4...' },
    { id: 'section2-5', title: '2.5. Entertainment', content: 'Content for section 2-5...' },
    { id: 'section2-6', title: '2.6. Health Insurance', content: 'Content for section 2-6...' },
    { id: 'section2-7', title: '2.7. Miscellaneous Cost', content: 'Content for section 2-7...' },
    { id: 'section3', title: '3. How Does A Cost Of Living Calculator Work?', content: 'Content for section 3...' },
    { id: 'section4', title: '4. Cost Of Living Based On Different Countries', content: 'Content for section 4...' },
    { id: 'section5', title: '5. What Costs Are Covered Under Education Loans?', content: 'Content for section 5...' },
    { id: 'section5-1', title: '5.1. Key Things To Remember When Applying For Education Loans', content: 'Content for section 5-1...' },
    { id: 'section5-1-1', title: '5.1.1. Loan Amount Limitation', content: 'Content for section 5-1-1...' },
    { id: 'section5-1-2', title: '5.1.2. Documentation Required', content: 'Content for section 5-1-2...' },
    { id: 'section5-1-3', title: '5.1.3 Disbursement Plan', content: 'Content for section 5-1-3...' },
    { id: 'section6', title: '6. Conclusion', content: 'Content for section 6...' }
]
const tools = [
    'Cost of living abroad',
    'SOP Generator',
    'EMI Calculator',
    'Health Insurance Comparison',
    'Tool 5',
    'Tool 6',
    'Tool 7',
    'Tool 8',
    'Tool 9',
    'Tool 10'
]

const BlogData = () => {
    const [showMore, setShowMore] = useState(false)
    const toolsToShow = showMore ? tools : tools.slice(0, 4)

    const [selectedContent, setSelectedContent] = useState("section1");
    const scrollToSection = (id) => {
        setSelectedContent(id);
        document.getElementById(id).scrollIntoView({ behavior: 'smooth' })
    }

    return (
        <div >
            <div className='p-9'>
                <NavBreadcrumbs />
            </div>
            <div className="flex ">
                <div className="w-64 p-4 h-screen sticky top-10">
                    <div>
                        Share
                        <div>

                        </div>
                    </div>
                    <h2 className="text-xl font-bold">TABLE OF CONTENT</h2>
                    <ul className="mt-4 space-y-2 overflow-y-auto h-screen">
                        {tableOfContents.map((item) => (
                            <li
                                key={item.id}
                                className={`cursor-pointer hover:underline ${selectedContent === item.id ? "font-bold" : ""}`}
                                onClick={() => scrollToSection(item.id)}
                            >
                                {item.text}
                            </li>
                        ))}
                    </ul>
                </div>
                <div className=" p-8 ">
                    <h1 className="text-3xl font-bold mb-4">My Blog Post Title</h1>
                    {blogContent.map((section) => (
                        <div key={section.id} id={section.id} className="mb-8">
                            <h2 className={section.id.startsWith('section5') ? 'text-xl font-bold' : 'text-2xl font-bold'}>
                                {section.title}
                            </h2>
                            <p>{section.content}</p>
                        </div>
                    ))}
                </div>
                <div className='sticky top-0 h-screen overflow-y-scroll flex flex-col items-center'>
                    <div className='scale-50'>
                        <SessionForm />
                    </div>
                    <div className="border bg-white w-[210px] rounded-lg">
                        <div className='p-3 w-full border-b'>
                            <span className="font-bold">Our <span className='text-gradient'>Tools</span></span>
                        </div>
                        <div className="flex flex-col px-2">
                            {toolsToShow.map((tool, index) => (
                                <div className='flex items-center justify-between py-4 border-b'>
                                    <h3 className="text-xs">{tool}</h3>
                                    <ArrowForwardIosIcon fontSize='small' className='text-[#140503] w-3' />
                                </div>
                            ))}
                            <div
                                className="py-4 text-[#4479CE] cursor-pointer text-xs"
                                onClick={() => setShowMore(!showMore)}
                            >
                                {showMore ? <div className='flex items-center gap-2'><RemoveCircleOutlineIcon fontSize='small' />Show less tools</div> : <div className='flex items-center gap-2'><AddCircleOutlineIcon fontSize='small' />Show more tools</div>}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default BlogData
