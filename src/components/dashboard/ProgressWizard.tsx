import * as React from 'react';
import Box from '@mui/material/Box';
import Stepper from '@mui/material/Stepper';
import Step from '@mui/material/Step';
import StepLabel from '@mui/material/StepLabel';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import CardMedia from '@mui/material/CardMedia';
import Image from 'next/image';

const steps = [
    {
        image: '/HowItWorks/loanEligibility.svg',
        description: 'Check loan eligibility',
        textGradient: "linear-gradient(90deg, #DA00FF 50%, #4479CE 785.86%)",
    },
    {
        image: '/HowItWorks/Experts.svg',
        description: 'Talk to our loan experts',
        textGradient: "linear-gradient(90.02deg, #DA00FF -132.99%, #4479CE 617.67%)",
    },
    {
        image: '/HowItWorks/Documents.svg',
        description: 'Get your documents verified',
        textGradient: "linear-gradient(90.01deg, #DA00FF -233.94%, #4479CE 390.24%)",
    },
    {
        image: '/HowItWorks/lowestInterests.svg',
        description: 'Choose from best interest rates',
        textGradient: "linear-gradient(90deg, #DA00FF -330.74%, #4479CE 227.06%)",

    },
    {
        image: '/HowItWorks/loanApproval.svg',
        description: 'Get loan sanctioned in 2 days',
        textGradient: "linear-gradient(90.01deg, #DA00FF -513.27%, #4479CE 98.81%)",
    },
];

const ProgressWizard = () => {
    return (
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
    );
}

export default ProgressWizard;
