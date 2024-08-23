"use client";
import React, { useCallback, useEffect, useRef, useState } from "react";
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

const HowItWorksDesktop: React.FC = () => {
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

  const handleScroll = useCallback(() => {
    if (componentRef.current) {
      const rect = componentRef.current.getBoundingClientRect();
      const totalHeight = rect.height;
      const windowScroll = window.scrollY || window.pageYOffset;
      const offsetTop = rect.top + windowScroll / 2;
      const windowBottom = windowScroll + window.innerHeight / 2;
      const scrolled = Math.min(((windowBottom - offsetTop) / totalHeight) * 100, 100);

      setScrollPercentage(scrolled);

      const newStep =
        scrolled >= 98 ? 5 :
          scrolled >= 85 ? 4 :
            scrolled >= 70 ? 3 :
              scrolled >= 50 ? 2 :
                scrolled >= 20 ? 1 : 0;

      if (newStep !== activeStep) {
        setActiveStep(newStep);
      }
    }
  }, [activeStep]);

  useEffect(() => {
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [handleScroll]);

  return (
    <div
      ref={componentRef}
      className="bg-white flex flex-col gap-20 py-20 relative"
      style={{ backgroundImage: "url('/image/HowItWorkBackground.svg')" }}
    >
      <div className="text-center wow animate__animated animate__fadeInUp">
        <span className="font-bold text-4xl text-black">
          {"How it"}
          <span className="text-gradient ml-2 text-gradient">{"Works ?"}</span>
        </span>
      </div>
      <div className="flex flex-col items-center justify-evenly px-24">
        <div className="flex justify-between w-full max-w-6xl">
          {[
            {
              image: loanEligible,
              alt: "Loan Eligibility",
              description: "Check loan eligibility",
              divStyle: "-ml-7",
              textGradient: "linear-gradient(90deg, #DA00FF 50%, #4479CE 785.86%)",
            },
            {
              image: experts,
              alt: "Experts",
              description: "Talk to our loan experts",
              divStyle: "-mr-4",
              textGradient: "linear-gradient(90.02deg, #DA00FF -132.99%, #4479CE 617.67%)",
            },
            {
              image: document,
              alt: "Documents",
              description: "Get your documents verified",
              divStyle: "-mr-10",
              textGradient: "linear-gradient(90.01deg, #DA00FF -233.94%, #4479CE 390.24%)",
            },
            {
              image: lowestInterests,
              alt: "Lowest Interests",
              description: "Choose from best interest rates",
              divStyle: "-mr-10",
              textGradient: "linear-gradient(90deg, #DA00FF -330.74%, #4479CE 227.06%)",
            },
            {
              image: loanApproval,
              alt: "Loan Approval",
              description: "Get loan sanctioned in 2 days",
              divStyle: "-mr-10",
              textGradient: "linear-gradient(90.01deg, #DA00FF -513.27%, #4479CE 98.81%)",
            },
          ].map(({ image, alt, description, textGradient, divStyle }, index) => (
            <div
              key={index}
              className={`flex flex-col items-center text-center textCheck ${divStyle}`}
            >
              <Image src={image} alt={alt} className={`w-[100px] h-[200px] ${activeStep === index + 1 ? "scale-150 transition-custom" : ""} hover:scale-150 transition-custom`} />
              <p className={`mt-36 text-base font-bold text-transparent bg-clip-text`} style={{ backgroundImage: textGradient }}>{description}</p>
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
              transitionProperty: 'width',
              transitionDuration: '0.0s',
              transitionTimingFunction: 'ease-out'
            }}
          ></div>
          <div className="absolute top-0 h-full bg-lime-200 w-[98%]"></div>
          <div className="flex items-center justify-between absolute top-[-25px] -left-3 w-full overflow-hidden z-40">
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
      {/* // apply now button // */}
      <div className="flex justify-center w-full">
        <ContactFormDialog>
          <button className=" bg-custom-effect p-3 px-6 w-44 rounded-10 text-white font-bold wow animate__animated animate__fadeInUp hover:scale-105 transition-custom" >
            Apply Now
          </button>
        </ContactFormDialog>
      </div>
    </div>
  );
};

export default HowItWorksDesktop;