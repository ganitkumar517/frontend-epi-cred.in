"use client";
import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import loanEligible from "../../../public/HowItWorks/loanEligibility.svg";
import experts from "../../../public/HowItWorks/Experts.svg";
import document from "../../../public/HowItWorks/Documents.svg";
import lowestInterests from "../../../public/HowItWorks/lowestInterests.svg";
import loanApproval from "../../../public/HowItWorks/loanApproval.svg";
import greyCoin from "../../../public/HowItWorks/greyCoin.svg";
import greenIcon from "../../../public/HowItWorks/greenTick.svg";
import Arrow from "../../../public/HowItWorks/rightArrow.svg";

interface CardProps {
  image: string;
  title: string;
  description: string;
}

const Card: React.FC<CardProps> = ({ image, title, description }) => (
  <div className="w-52 h-52 bg-white flex flex-col items-center justify-center shadow-lg m-4 rounded-10 border border-primary-75 p-2 text-start">
    <Image src={image} alt={title} width={100} height={100} className="mb-4" />
    <div className="flex items-center justify-center w-full gap-1 mb-2">
      <h3 className="font-bold text-xs">{title}</h3>
      <Image src={Arrow} alt="arrow" />
    </div>
    <p className="text-[8px]">{description}</p>
  </div>
);

const HowItWorks: React.FC = () => {
  const componentRef = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<HTMLDivElement>(null);
  const [activeStep, setActiveStep] = useState(0);
  const steps = [
    { icon: greyCoin, activeIcon: greenIcon, label: "Step 1" },
    { icon: greyCoin, activeIcon: greenIcon, label: "Step 2" },
    { icon: greyCoin, activeIcon: greenIcon, label: "Step 3" },
    { icon: greyCoin, activeIcon: greenIcon, label: "Step 4" },
    { icon: greyCoin, activeIcon: greenIcon, label: "Step 5" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      if (timelineRef.current) {
        const rect = timelineRef.current.getBoundingClientRect();
        const scrollY = window.scrollY || window.pageYOffset;
        const offsetTop = rect.top + 100;
        const windowBottom = scrollY + window.innerHeight;

        steps.forEach((_, index) => {
          const stepOffset = offsetTop + (index * rect.height) / steps.length;
          if (windowBottom > stepOffset) {
            setActiveStep((prevStep) => {
              if (prevStep !== index + 1) {
                return index + 1;
              }
              return prevStep;
            });
          }
        });
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [steps]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveStep(0);
          }
        });
      },
      { threshold: 0.1 }
    );

    if (componentRef.current) {
      observer.observe(componentRef.current);
    }

    return () => {
      if (observer && componentRef.current) {
        observer.unobserve(componentRef.current);
      }
    };
  }, []);

  return (
    <div
      ref={componentRef}
      className="bg-white flex flex-col gap-20 py-20 relative"
      style={{ backgroundImage: "url('/image/HowItWorkBackground.svg')" }}
    >
      <div className="text-center">
        <span className="font-bold text-3xl text-black">
          {"How it"}
          <span className="text-gradient ml-2 text-gradient">{"works ?"}</span>
        </span>
      </div>
      <div className="flex flex-col items-center justify-evenly px-24">
        <div className="flex justify-between w-full max-w-6xl">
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
              className="flex flex-col items-center text-center textCheck "
            >
              <Image src={image} alt={alt} className="w-[100px] h-[200px]" />
              <p className={"mt-36 text-sm " + textGradient}>{description}</p>
            </div>
          ))}
        </div>
      </div>

      <div
        ref={timelineRef}
        className="flex items-center justify-evenly w-full max-w-6xl mt-12 mx-auto absolute top-[400px]"
        style={{ left: "calc(50% - 567px)" }}
      >
        <div className="relative w-full h-2">
          <div
            className="absolute top-0 left-0 h-full transition-all duration-300"
            style={{
              width: `${(activeStep / steps.length) * 100}%`,
              backgroundColor: "#ffffff",
            }}
          ></div>
          <div className="absolute top-0 left-0 h-full w-full bg-lime-200 mx-auto"></div>
          <div className="flex items-center justify-between absolute top-[-20px] left-0 w-full">
            {steps.map((step, index) => (
              <React.Fragment key={index}>
                <Image
                  src={activeStep > index ? step.activeIcon : step.icon}
                  alt={step.label}
                  width={50}
                  height={50}
                  className="mx-0"
                />
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>
      {/* // apply now button // */}
      <div className="flex justify-center w-full">
        <button className="bg-custom-effect p-3 px-6 w-44 rounded-10 text-white font-bold">
          Apply Now
        </button>
      </div>
    </div>
  );
};

export default HowItWorks;
