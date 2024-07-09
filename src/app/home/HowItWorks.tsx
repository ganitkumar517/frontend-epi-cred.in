"use client";
import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import loanEligible from "../../../public/HowItWorks/loanEligibility.svg";
import experts from "../../../public/HowItWorks/Experts.svg";
import document from "../../../public/HowItWorks/Documents.svg";
import lowestInterests from "../../../public/HowItWorks/lowestInterests.svg";
import loanApproval from "../../../public/HowItWorks/loanApproval.svg";
import greyCoin1 from "../../../public/HowItWorks/greyCoin1.svg";
import greyCoin2 from "../../../public/HowItWorks/greyCoin2.svg";
import greyCoin3 from "../../../public/HowItWorks/greyCoin3.svg";
import greyCoin4 from "../../../public/HowItWorks/greyCoin4.svg";
import greyCoin5 from "../../../public/HowItWorks/greyCoin5.svg";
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
      <div className="text-center wow animate__animated animate__fadeInUp">
        <span className="font-bold text-4xl text-black">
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
              divStyle: "-ml-7 ",
              textGradient:
                "bg-gradient-to-r from-purple-700 to-blue-500 text-transparent bg-clip-text ",
            },
            {
              image: experts,
              alt: "Experts",
              description: "Talk to our loan experts",
              divStyle: "-mr-4",
              textGradient:
                "bg-gradient-to-r from-purple-600 to-blue-500 text-transparent bg-clip-text ",
            },
            {
              image: document,
              alt: "Documents",
              description: "Get your documents verified",
              divStyle: "-mr-10",
              textGradient:
                "bg-gradient-to-r from-purple-600 via-purple-700 to-blue-500 text-transparent bg-clip-text ",
            },
            {
              image: lowestInterests,
              alt: "Lowest Interests",
              description: "Choose from best interest rates",
              divStyle: "-mr-10",
              textGradient:
                "bg-gradient-to-r from-purple-600 to-blue-500 text-transparent bg-clip-text ",
            },
            {
              image: loanApproval,
              alt: "Loan Approval",
              description: "Get loan sanctioned in 2 days",
              divStyle: "-mr-10",
              textGradient:
                "bg-gradient-to-r from-purple-600 to-blue-500 text-transparent bg-clip-text",
            },
          ].map(({ image, alt, description, textGradient, divStyle }, index) => (
            <div
              key={index}
              className={`flex flex-col items-center text-center textCheck ${divStyle}`}
            >
              <Image src={image} alt={alt} className={`w-[100px] h-[200px] ${activeStep === index + 1 ? "scale-150 transition-custom" : ""} hover:scale-150 transition-custom`} />
              <p className={`mt-36 text-base font-bold ${textGradient}`}>{description}</p>
            </div>
          ))}
        </div>
      </div>

      <div
        className="flex items-center justify-evenly w-full max-w-6xl mt-12 mx-auto absolute top-[400px]"
        style={{ left: "calc(50% - 567px)" }}
      >
        <div className="relative w-full h-2">
          <div
            className="absolute top-0 left-0 h-full transition-all ease-out duration-500 z-10"
            style={{
              width: `${scrollPercentage - 2}%`,
              background: `linear-gradient(to right, #32CD32 ${scrollPercentage}%, #D9F99D ${scrollPercentage}%)`,
              transition: "width 0.1s, background 0.1s",
            }}
          ></div>
          <div className="absolute top-0 h-full bg-lime-200 w-[98%]"></div>
          <div className="flex items-center justify-between absolute top-[-25px] -left-3 w-full overflow-hidden z-40">
            {steps.map((step, index) => (
              <React.Fragment key={index}>
                <Image
                  src={activeStep > index ? step.activeIcon : step.icon}
                  alt={step.label}
                  width={64}
                  height={64}
                  className="mx-0 transition-all"
                />
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>
      {/* // apply now button // */}
      <div className="flex justify-center w-full">
        <button className="shin bg-custom-effect p-3 px-6 w-44 rounded-10 text-white font-bold wow animate__animated animate__fadeInUp">
          Apply Now
        </button>
      </div>
    </div>
  );
};

export default HowItWorks;
