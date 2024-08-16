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
import { useRouter } from "next/navigation";
import ContactFormDialog from "@/components/common/ContactFormDialog";

interface CardProps {
    image: string;
    title: string;
    description: string;
}



const HowItWorksMobile: React.FC = () => {
    const router = useRouter()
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
                console.log(scrolled, "this is scrol")
                if (scrolled <= 102) {
                    setScrollPercentage(scrolled);
                } else if (scrolled > 102) {
                    setScrollPercentage(102);
                }

                let step = 0;
                if (scrolled >= 15 && scrolled < 52) {
                    step = 1;
                } else if (scrolled >= 52 && scrolled < 72) {
                    step = 2;
                } else if (scrolled >= 72 && scrolled < 87) {
                    step = 3;
                } else if (scrolled >= 87 && scrolled < 102) {
                    step = 4;
                } else if (scrolled >= 102) {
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
            <div className="text-center mb-20">
                <span className="font-bold text-3xl text-black">
                    {"How it"}
                    <span className="text-gradient ml-2 text-gradient">{"Works ?"}</span>
                </span>
            </div>
            <div className="relative">
                <div className="absolute w-1 bg-lime-200 h-[93%] left-[20%] transform -translate-x-1/2 "></div>
                {[
                    {
                        image: loanEligible,
                        alt: "Loan Eligibility",
                        description: "Check loan eligibility",
                        divStyle: '-mt-[100px]',
                        textGradient:
                            " linear-gradient(90deg, #DA00FF 2.31%, #4479CE 844.04%) ",
                    },
                    {
                        image: experts,
                        alt: "Experts",
                        description: "Talk to our loan experts",
                        divStyle: 'mt-0',
                        textGradient:
                            "linear-gradient(90.02deg, #DA00FF -132.99%, #4479CE 617.67%) ",
                    },
                    {
                        image: document,
                        alt: "Documents",
                        description: "Get your documents verified",
                        divStyle: 'mt-0',
                        textGradient:
                            "linear-gradient(90.01deg, #DA00FF -233.94%, #4479CE 390.24%) ",
                    },
                    {
                        image: lowestInterests,
                        alt: "Lowest Interests",
                        description: "Choose from best interest rates",
                        divStyle: 'mt-0',
                        textGradient:
                            "linear-gradient(90deg, #DA00FF -330.74%, #4479CE 227.06%) ",
                    },
                    {
                        image: loanApproval,
                        alt: "Loan Approval",
                        description: "Get loan sanctioned in 2 days",
                        divStyle: '-mb-[90px]',
                        textGradient:
                            "linear-gradient(90.01deg, #DA00FF -513.27%, #4479CE 98.81%) ",
                    },
                ].map(({ image, alt, description, textGradient, divStyle }, index) => (
                    <div
                        key={index}
                        className={` flex items-center w-full  flex-row-reverse mb-36 -ml-16 text-center`}
                    >
                        <div className={`${divStyle} w-1/2 flex flex-col items-center ${activeStep === index + 1 ? "scale-125 transition-custom" : ""
                            } transition-custom`}>
                            <Image
                                src={image}
                                alt={alt}
                                className={`w-[150px] h-[150px] mb-4`}
                            />
                            <p className={`text-base font-bold`} style={{
                                background: textGradient,
                                WebkitBackgroundClip: 'text',
                                backgroundClip: 'text',
                                WebkitTextFillColor: 'transparent',
                            }}>{description}</p>
                        </div>
                        <div className="w-1/2"></div>
                    </div>
                ))}

                <div className="w-full max-w-6xl mt-12 mx-auto md:h-full">
                    <div className="absolute top-0 w-1 bg-lime-200 h-[93%] left-[20%] transform -translate-x-1/2">
                        <div
                            className="absolute top-0 left-0 w-full transition-all ease-out duration-500"
                            style={{
                                background: `linear-gradient(to bottom, #32CD32 ${scrollPercentage}%, #D9F99D ${scrollPercentage}%)`,
                                transition: "height 0.1s",
                                height: `${scrollPercentage - 2}%`,
                            }}
                        ></div>
                    </div>
                    <div className="absolute -top-3 h-[96%] left-[20%] transform -translate-x-1/2 flex flex-col justify-between">
                        {steps.map((step, index) => (
                            <div key={index} className="relative">
                                <Image
                                    src={step.icon}
                                    alt={step.label}
                                    width={64}
                                    height={64}
                                    className="mx-0"
                                />
                                <Image
                                    src={step.activeIcon}
                                    alt={`${step.label} active`}
                                    width={64}
                                    height={64}
                                    className={`mx-0 absolute top-0 left-0 transition-opacity duration-0 ${activeStep > index ? 'opacity-100' : 'opacity-0'
                                        }`}
                                />
                            </div>
                        ))}
                    </div>
                </div>
            </div>
            <div className="flex justify-center w-full mt-8 md:mt-16">
                <ContactFormDialog>
                    <button className="bg-custom-effect p-3 px-6 w-44 rounded-10 text-white font-bold" >
                        Apply Now
                    </button>
                </ContactFormDialog>
            </div>
        </div>
    );
};

export default HowItWorksMobile;
