import React from 'react'
import Image from 'next/image'
import Step1 from '../../../../public/services/moneys.png'
import Step2 from '../../../../public/services/health.png'
import Step3 from '../../../../public/services/duration.png'
import AliceCarousel from 'react-alice-carousel';
import 'react-alice-carousel/lib/alice-carousel.css';

const TypeCredit = () => {
    const cardData = [
        {
          imageSrc: '/services/lock-icon.png',
          title: 'Secured',
          subtitle: 'Credit Card',
          content: (
            <>
              <p className="mb-2 text-[#8D8D8D]">
              Secured cards can be a good option for those who do not possess any credit history in the US. Secured credit cards must be secured with a refundable deposit, which is collateral and also used to determine your credit limit. For example, if you deposited $500, your credit limit would likely be $500. 
              </p>
              <h4 className="font-semibold text-lg mt-6">
                Why Choose A <span className="text-purple-600">Secured Credit Card?</span>
              </h4>
              <ul className="list-disc pl-5 mt-2 space-y-2 text-[#8D8D8D]">
                <li>Ideal for students with no credit history.</li>
                <li>Will Helps build strong credit score with responsible usage.</li>
                <li>Many secured cards offer a pathway to upgrade to an unsecured card after a few months of responsible usage. </li>
              </ul>
              <p className="font-semibold mt-2">
              Popular options are Capital One Platinum Secured Credit Card and Discover it Secured Credit Card 
              </p>
            </>
          ),
        },
        {
          imageSrc: '/services/student-icon.png',
          title: 'Student',
          subtitle: 'Credit Card?',
          content: (
            <>
              <p className="mb-2 text-[#8D8D8D]">
              Student credit cards are specifically marketed to college students and carry lower credit limits with features appropriate for younger consumers. They do not require a security deposit, unlike secured cards, which is why they are appropriate for students with a very bad or no credit history. 
              </p>
              <h4 className="font-semibold text-lg mt-6">
                Benefits Of <span className="text-purple-600">Student Credit Card</span>
              </h4>
              <ul className="list-disc pl-5 mt-2 space-y-2 text-[#8D8D8D]">
                <li>Many offer cashback rewards on everyday purchases like dining, groceries, and streaming services..</li>
                <li>Some provide incentives for good financial habits, such as bonuses for on-time payments.</li>
                <li>Helps in establishing a credit history, and you will also be given some sort of flexibility. </li>
              </ul>
              <p className="font-semibold mt-2">
              Popular student credit cards are Discover it Student Cash Back, Capital One Savor One Student Cash Rewards Credit Card 
              </p>
            </>
          ),
        },
        {
          imageSrc: '/services/noannual-icon.png',
          title: 'No Annual Fee',
          subtitle: 'Credit Card?',
          content: (
            <>
              <p className="mb-2 text-[#8D8D8D]">
              If you are someone who does not want to pay any annual fee on a US credit card, this option will be suitable for you. By not paying any annual charges, you will be able to save some money and use your card whenever you need. 
              </p>
              <h4 className="font-semibold text-lg mt-6">
                Why Choose A <span className="text-purple-600">No Fee Credit Card?</span>
              </h4>
              <ul className="list-disc pl-5 mt-2 space-y-2 text-[#8D8D8D]">
                <li>Saves money in the long run, as you don’t have to pay yearly charges. </li>
                <li>Many no-fee cards offer rewards and cashback. </li>
                <li>Some also come with 0% APR introductory offers, which can be helpful in managing initial expenses. </li>
              </ul>
              <p className="font-semibold mt-2">
              Some popular no-annual-fee credit cards are Chase Freedom Student Credit Card and Bank of America Travel Rewards Credit Card for Students. 
              </p>
            </>
          ),
        },
      ];
      

    const renderCard = (card: any, index: number) => (
        <div
          key={index}
          className="w-full max-w-sm bg-white shadow-md rounded-xl border p-4 h-[400px] flex flex-col"
        >
          <div className="flex-shrink-0 mb-2 flex flex-col items-center">
            <img src={card.imageSrc} alt={card.title} className="w-[200px] h-16 object-contain" />
            <h3 className="text-lg font-semibold text-center mt-6">
              {card.title} <span className="text-purple-600">{card.subtitle}</span>
            </h3>
          </div>
          <div className="overflow-y-auto pr-2 mt-3 text-sm text-gray-700 flex-grow">
            {card.content}
          </div>
        </div>
    )
    const responsive = {
        0: { items: 1 },
        600: { items: 2 },
        1024: { items: 2 },
    };

    const items = cardData.map((ele, index) => (
        <div key={index} className='p-4'>
            {renderCard(ele, index)}
        </div>
    ));

    return (
        <div className='flex flex-col justify-center items-center pt-8 px-4'>
            <h2 className='md:text-xl lg:text-2xl text-base text-[#3A3A3A] py-4 font-bold text-center'>Types Of Credit For  <span className='text-gradient'>International Students In USA</span> </h2>
            <p className=' md:text-sm  text-xs lg:px-20 md:px-10 px-4'>Below is the list of the documents you will require in order to get a Forex card:</p>
            <div className="hidden md:grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 lg:gap-12 py-10 ">
      {cardData.map((card, index) => (
        <div
          key={index}
          className="w-full max-w-sm bg-white shadow-md rounded-xl border p-4 h-[400px] flex flex-col"
        >
          <div className="flex-shrink-0 mb-2 flex flex-col items-center">
            <img src={card.imageSrc} alt={card.title} className="w-[200px] h-16 object-contain" />
            <h3 className="text-lg mt-6 font-semibold text-center">
              {card.title} <span className="text-purple-600">{card.subtitle}</span>
            </h3>
          </div>
          <div className="overflow-y-auto pr-2 mt-3  text-sm text-gray-700 flex-grow">
            {card.content}
          </div>
        </div>
      ))}
    </div>

            <div className='block md:hidden w-full mt-10'>
                <AliceCarousel
                    items={items}
                    responsive={responsive}
                    autoPlay={true}
                    autoPlayInterval={3000}
                    infinite={true}
                    disableDotsControls={false}
                    disableButtonsControls={true}
                    mouseTracking={true}
                />
            </div>
        </div>
    );
}

export default TypeCredit;
