"use client";
import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import loanEligible from "../../../../public/HowItWorks/loanEligibility.svg";
import experts from "../../../../public/HowItWorks/Experts.svg";
import document from "../../../../public/HowItWorks/Documents.svg";
import lowestInterests from "../../../../public/HowItWorks/lowestInterests.svg";
import loanApproval from "../../../../public/HowItWorks/loanApproval.svg";
import greyCoin1 from "../../../../public/HowItWorks/greyCoin1.svg";
import greyCoin2 from "../../../../public/HowItWorks/greyCoin2.svg";
import greyCoin3 from "../../../../public/HowItWorks/greyCoin3.svg";
import greyCoin4 from "../../../../public/HowItWorks/greyCoin4.svg";
import greyCoin5 from "../../../../public/HowItWorks/greyCoin5.svg";
import greenIcon from "../../../../public/HowItWorks/greenTick.svg";
import Arrow from "../../../../public/HowItWorks/rightArrow.svg";

interface CardProps {
    image: string;
    title: string;
    description: string;
}



const HowItWorksDesktop: React.FC = () => {
    const componentRef = useRef<HTMLDivElement>(null);
    const [activeStep, setActiveStep] = useState(0);
    const [scrollPercentage, setScrollPercentage] = useState(0);
    const steps = [
        { icon: greyCoin1, activeIcon: greenIcon, label: "Step 1" },
        { icon: greyCoin2, activeIcon: greenIcon, label: "Step 2" },
        { icon: greyCoin3, activeIcon: greenIcon, label: "Step 3" },
        { icon: greyCoin4, activeIcon: greenIcon, label: "Step 4" },
        { icon: greyCoin5, activeIcon: greenIcon, label: "Step 5" },
    ];

    useEffect(() => {
        const handleScroll = () => {
            if (componentRef.current) {
                const rect = componentRef.current.getBoundingClientRect();
                const totalHeight = rect.height;
                const windowScroll = window.scrollY || window.pageYOffset;
                const offsetTop = rect.top + windowScroll / 2;
                const windowBottom = windowScroll + window.innerHeight / 2;
                const scrolled = ((windowBottom - offsetTop) / totalHeight) * 100;

                if (scrolled <= 100) {
                    setScrollPercentage(scrolled);
                } else if (scrolled > 100) {
                    setScrollPercentage(100);
                }

                let step = 0;
                if (scrolled >= 20 && scrolled < 50) {
                    step = 1;
                } else if (scrolled >= 50 && scrolled < 70) {
                    step = 2;
                } else if (scrolled >= 70 && scrolled < 85) {
                    step = 3;
                } else if (scrolled >= 85 && scrolled < 100) {
                    step = 4;
                } else if (scrolled >= 98) {
                    step = 5;
                }
                setActiveStep(step);
            }
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, [steps]);

    return (
        <div
            ref={componentRef}
            className="bg-white flex flex-col gap-20 py-20 relative"
            style={{ backgroundImage: "url('/image/HowItWorkBackground.svg')" }}
        >
            <div className="text-center mb-16">
                <span className="font-bold text-3xl text-black">
                    {"How it"}
                    <span className="text-gradient ml-2 text-gradient">{"works ?"}</span>
                </span>
            </div>
            <div className="hidden md:flex md:flex-col md:items-center md:justify-center md:relative md:py-16">
                <div className="absolute w-1 bg-lime-200 h-full left-1/2 transform -translate-x-1/2"></div>
                {[
                    {
                        image: loanEligible,
                        alt: "Loan Eligibility",
                        description: "Check loan eligibility",
                        textGradient:
                            "bg-gradient-to-r from-purple-700 to-blue-500 text-transparent bg-clip-text",
                    },
                    {
                        image: experts,
                        alt: "Experts",
                        description: "Talk to our loan experts",
                        textGradient:
                            "bg-gradient-to-r from-purple-600 to-blue-500 text-transparent bg-clip-text",
                    },
                    {
                        image: document,
                        alt: "Documents",
                        description: "Get your documents verified",
                        textGradient:
                            "bg-gradient-to-r from-purple-600 via-purple-700 to-blue-500 text-transparent bg-clip-text",
                    },
                    {
                        image: lowestInterests,
                        alt: "Lowest Interests",
                        description: "Choose from best interest rates",
                        textGradient:
                            "bg-gradient-to-r from-purple-600 to-blue-500 text-transparent bg-clip-text",
                    },
                    {
                        image: loanApproval,
                        alt: "Loan Approval",
                        description: "Get loan sanctioned in 2 days",
                        textGradient:
                            "bg-gradient-to-r from-purple-600 to-blue-500 text-transparent bg-clip-text",
                    },
                ].map(({ image, alt, description, textGradient }, index) => (
                    <div
                        key={index}
                        className={`flex items-center mb-16 w-full ${index % 2 === 0 ? "flex-row" : "flex-row-reverse"
                            }`}
                    >
                        <div className={`w-1/2 flex flex-col items-center ${index % 2 === 0 ? "pr-16" : "pl-16"
                            }`}>
                            <Image
                                src={image}
                                alt={alt}
                                className={`w-[100px] h-[200px] ${activeStep === index + 1 ? "scale-150 transition-custom" : ""
                                    } hover:scale-150 transition-custom mb-4`}
                            />
                            <p className={`text-base font-bold ${textGradient}`}>{description}</p>
                        </div>
                        <div className="w-1/2"></div>
                    </div>
                ))}
            </div>

            <div className="relative w-full max-w-6xl mt-12 mx-auto md:h-full">
                <div className="absolute w-1 bg-lime-200 h-full left-1/2 transform -translate-x-1/2">
                    <div
                        className="absolute top-0 left-0 w-full transition-all ease-out duration-500"
                        style={{
                            background: `linear-gradient(to bottom, #32CD32, #D9F99D)`,
                            transition: "height 0.1s",
                            height: `${scrollPercentage}%`,
                        }}
                    ></div>
                </div>
                <div className="absolute top-0 left-1/2 transform -translate-x-1/2 h-full">
                    <div className="flex flex-col justify-between h-full">
                        {steps.map((step, index) => (
                            <div key={index} className="relative">
                                <Image
                                    src={activeStep > index ? step.activeIcon : step.icon}
                                    alt={step.label}
                                    width={40}
                                    height={40}
                                    className={`transition-all absolute left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-10 ${activeStep > index ? 'scale-125' : ''
                                        }`}
                                />
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <div className="flex justify-center w-full mt-8 md:mt-16">
                <button className="bg-custom-effect p-3 px-6 w-44 rounded-10 text-white font-bold">
                    Apply Now
                </button>
            </div>
        </div>
    );
};

export default HowItWorksDesktop;
