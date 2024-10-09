import React from 'react'
import Review1 from '../../../../public/services/review1.svg'
import Review2 from '../../../../public/services/review2.svg'
import Image from 'next/image'

const Review = () => {

    const cardsData = [
        {
            id: 1,
            description: "The SIM card worked flawlessly during my semester abroad. The loan process was straightforward, though interest rates were a bit high. Overall, a reliable service for students.",
            profilePic: Review1,
            name: "John Doe",
            designation: "Software Engineer",
        },
        {
            id: 2,
            description: "The SIM card worked flawlessly during my semester abroad. The loan process was straightforward, though interest rates were a bit high. Overall, a reliable service for students.",
            profilePic: Review2,
            name: "Jane Smith",
            designation: "Product Manager",
        },
        {
            id: 3,
            description: "The SIM card worked flawlessly during my semester abroad. The loan process was straightforward, though interest rates were a bit high. Overall, a reliable service for students.",
            profilePic: Review1,
            name: "Alice Brown",
            designation: "UX Designer",
        },
        {
            id: 4,
            description: "The SIM card worked flawlessly during my semester abroad. The loan process was straightforward, though interest rates were a bit high. Overall, a reliable service for students.",
            profilePic: Review2,
            name: "Bob Martin",
            designation: "Data Scientist",
        },
        {
            id: 5,
            description: "The SIM card worked flawlessly during my semester abroad. The loan process was straightforward, though interest rates were a bit high. Overall, a reliable service for students.",
            profilePic: Review1,
            name: "Charlie Adams",
            designation: "DevOps Engineer",
        },
        {
            id: 6,
            description: "The SIM card worked flawlessly during my semester abroad. The loan process was straightforward, though interest rates were a bit high. Overall, a reliable service for students.",
            profilePic: Review2,
            name: "Eve Turner",
            designation: "Marketing Manager",
        },
    ];

  return (
    <div className='flex flex-col justify-center items-center pt-8'>
        <h1 className='text-3xl text-gradient py-4 font-bold'>Review</h1>
        <div className="grid grid-cols-3 gap-8 pt-6">
            {cardsData.map((card, index) => (
                <div
                    key={card.id}
                    className={`w-[420px] h-[250px] bg-[#EAECFF] rounded-lg p-4 flex flex-col justify-between 
                    ${ (index + 1) % 3 === 2 ? 'transform translate-y-4' : '' }`} 
                >
                   
                    <p className="text-[#3A3A3A] text-base pt-5">{card.description}</p>

                    
                    <div className="flex items-center">
                    <Image src={card.profilePic} alt="" width={64} height={64} className='mr-3' />
                        <div>
                            <p className="text-[#3A3A3A] font-semibold">{card.name}</p>
                            <p className="text-[#7A7A7A]">{card.designation}</p>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    </div>
  )
}

export default Review
