import React from 'react';
import Box from '@mui/material/Box';
import Stepper from '@mui/material/Stepper';
import Step from '@mui/material/Step';
import StepLabel from '@mui/material/StepLabel';
import Image from 'next/image';
import AliceCarousel from 'react-alice-carousel';
import 'react-alice-carousel/lib/alice-carousel.css';

const steps = [
    {
        image: 'https://res.cloudinary.com/dydvnnl6r/image/upload/w_80,h_80/v1/HowItWorks/newImages/size80/ylcd9vqbidlgyu8sfofm',
        description: 'Check loan eligibility',
        textGradient: "linear-gradient(90deg, #DA00FF 50%, #4479CE 785.86%)",
    },
    {
        image: 'https://res.cloudinary.com/dydvnnl6r/image/upload/w_80,h_80/v1/HowItWorks/newImages/size80/cafgd9y5ed1aqrbxbify',
        description: 'Talk to our loan experts',
        textGradient: "linear-gradient(90.02deg, #DA00FF -132.99%, #4479CE 617.67%)",
    },
    {
        image: 'https://res.cloudinary.com/dydvnnl6r/image/upload/w_80,h_80/v1/HowItWorks/newImages/size80/unfdrt7mmtiibalkevn1',
        description: 'Get your documents verified',
        textGradient: "linear-gradient(90.01deg, #DA00FF -233.94%, #4479CE 390.24%)",
    },
    {
        image: 'https://res.cloudinary.com/dydvnnl6r/image/upload/w_80,h_80/v1/HowItWorks/newImages/size80/kqwnbkmvsrc7fxm16uwz',
        description: 'Choose from best interest rates',
        textGradient: "linear-gradient(90deg, #DA00FF -330.74%, #4479CE 227.06%)",
    },
    {
        image: 'https://res.cloudinary.com/dydvnnl6r/image/upload/w_80,h_80/v1/HowItWorks/newImages/size80/zss79hf9rgtdm7rx9zl3',
        description: 'Get loan sanctioned in 2 days',
        textGradient: "linear-gradient(90.01deg, #DA00FF -513.27%, #4479CE 98.81%)",
    },
];

const renderStepCard = (step: any, index: number) => (
    <div key={index} className='relative flex flex-col justify-between items-center h-32'>
        <p className='py-10 absolute left-10 text-[#4273c3] text-xs lg:hidden block'>Step {index + 1} <span className='text-[#3A3A3A]'>of 5</span></p>
        <Image src={step.image} alt='step-image' width={80} height={80} />
        <p className='text-xs font-bold text-transparent bg-clip-text text-center' style={{ backgroundImage: step.textGradient }}>
            {step.description}
        </p>
        <div className='bg-[#F2F2F2] h-[100px] w-[100px] rounded-full absolute top-0 left-[37%] -z-50'></div>
    </div>

);

const ProgressWizard = () => {
    const items = steps.map((step, index) => (
        <div key={index} className='p-2'>
            {renderStepCard(step, index)}
        </div>
    ));

    const responsive = {
        0: { items: 1 },
        600: { items: 2 },
        1024: { items: 3 },
    };

    return (
        <div>
            {/* Mobile and Tablet View */}
            <div className='block lg:hidden w-screen'>
                <AliceCarousel
                    items={items}
                    responsive={responsive}
                    autoPlay={true}
                    autoPlayInterval={2000}
                    infinite={true}
                    disableDotsControls={false}
                    disableButtonsControls={true}
                    mouseTracking={true}
                />
            </div>

            {/* Desktop View */}
            <div className='hidden lg:block'>
                <Box sx={{ width: '100%' }}>
                    <Stepper activeStep={1} alternativeLabel>
                        {steps.map((step, index) => (
                            <Step key={index}>
                                <StepLabel className='relative z-10'>
                                    <div className='flex flex-col justify-between items-center h-32'>
                                        <Image src={step.image} alt='images' width={80} height={80} />
                                        <p className={`text-xs font-bold text-transparent bg-clip-text`} style={{ backgroundImage: step.textGradient }}>
                                            {step.description}
                                        </p>
                                    </div>
                                </StepLabel>
                                <div className='bg-[#F2F2F2] h-[100px] w-[100px] rounded-full absolute top-0 left-[29%] -z-50'></div>
                            </Step>
                        ))}
                    </Stepper>
                </Box>
            </div>
        </div>
    );
};

export default ProgressWizard;
