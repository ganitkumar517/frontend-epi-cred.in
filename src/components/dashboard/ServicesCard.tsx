import React from 'react';
import AliceCarousel from 'react-alice-carousel';
import 'react-alice-carousel/lib/alice-carousel.css';
import { steps } from './layout/constant'; // Import your `steps` data
import ContactFormDialog from '../common/ContactFormDialog';
import { useRouter } from 'next/navigation';

const ServicesCard = () => {
    const router = useRouter();
    const renderCard = (ele: any, index: number) => (
        <div key={index} className=' h-32 rounded-2xl flex items-center pr-6 pl-4 gap-2' style={{ background: ele.cardStyle }}>
            <div>
                <p className={`text-xl mb-2 font-bold ${ele.textColor}`}>{ele.label}</p>
                <p className='text-secondary-75 text-xs'>{ele.description}</p>
            </div>
            <div>
                {ele.label === 'Education Loan' ?
                    <button className={`py-4 ${ele.buttonColor} text-white w-28 rounded-xl font-bold`} style={{ boxShadow: ele.buttonStyle }} onClick={() => router.push('/dashboard/services/education-loan')}>Apply Now</button>
                    : <ContactFormDialog>
                        <button className={`py-4 ${ele.buttonColor} text-white w-28 rounded-xl font-bold`} style={{ boxShadow: ele.buttonStyle }}>Apply Now</button>
                    </ContactFormDialog>
                }
            </div>
        </div>
    );

    const items = steps.map((ele, index) => (
        <div key={index} className='p-4'>
            {renderCard(ele, index)}
        </div>
    ));

    const responsive = {
        0: { items: 1 },
        600: { items: 2 },
        1024: { items: 2 },
    };

    return (
        <div className='py-10'>
            {/* Mobile & Tablet View */}
            <div className='block lg:hidden w-screen'>
                <AliceCarousel
                    items={items}
                    responsive={responsive}
                    // autoPlay={true}
                    // autoPlayInterval={3000}
                    // infinite={true}
                    disableDotsControls={false}
                    disableButtonsControls={true}
                    mouseTracking={true}
                />
            </div>

            {/* Desktop View */}
            <div className='hidden lg:grid grid-cols-2 gap-y-12 xl:gap-x-0 lg:gap-x-12 lg:w-full xl:w-[750px]'>
                {steps.map((ele, index) => (
                    <div key={index} className='lg:w-full xl:w-80 lg:justify-between w-80 h-32 rounded-2xl flex items-center pr-6 pl-4 gap-2' style={{ boxShadow: "0px 8px 48px 0px #00000029", background: ele.cardStyle }}>
                        <div>
                            <p className={`text-xl mb-2 font-bold ${ele.textColor}`}>{ele.label}</p>
                            <p className='text-secondary-75 text-xs'>{ele.description}</p>
                        </div>
                        <div>
                            {ele.label === 'Education Loan' ?
                                <button className={`py-4 ${ele.buttonColor} text-white w-28 rounded-xl font-bold`} style={{ boxShadow: ele.buttonStyle }} onClick={() => router.push('/dashboard/services/education-loan')}>Apply Now</button>
                                :
                                <ContactFormDialog>
                                    <button className={`py-4 ${ele.buttonColor} text-white w-28 rounded-xl font-bold`} style={{ boxShadow: ele.buttonStyle }}>Apply Now</button>
                                </ContactFormDialog>
                            }
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ServicesCard;
