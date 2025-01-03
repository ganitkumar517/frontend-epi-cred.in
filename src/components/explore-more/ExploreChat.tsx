import React from 'react'
import Content from './Content'
import Image from 'next/image';
const ChatIcon = "https://res.cloudinary.com/dydvnnl6r/image/upload/v1735553087/services/kuqabh5vrb3rqacdnl54.svg"

export default function ExploreChat() {
    const contentData = {
        headings: {
            heading1: "Your Education",
            heading2: "Financing Partner on WhatsApp"
        },
        items: [
            "Get genuine scholarships and the best loan deals instantly.",
            "Access expert guidance on loan refinancing and repayment options.",
            "Explore health insurance and other financial support services.",
            "Chat anytime—personalized help just a message away!"
        ],
        buttons: [
            "Start Chat"
        ]
    };
    return (
        <div
            className="bg-white flex lg:flex-row flex-col justify-between items-center sm:gap-20 gap-6 sm:px-20 px-7 py-16"
            style={{ backgroundImage: "url('/image/HowItWorkBackground.svg')" }}
        >
            <Image className='w-[300px] h-[300px] order-1 lg:order-2' width={200} height={200} alt='EpiCred-chat-icon' src={ChatIcon} />
            <div className="order-2 lg:order-1">

            <Content contentData={contentData}   />
            </div>
        </div>
    )
}
