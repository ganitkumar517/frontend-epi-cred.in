import Image from "next/image";
import React, { useState } from "react";
import ClaimFormDialog from "./ClaimFormDialog";

export default function BannerPage() {
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const [isDialogOpenAdvice, setDialogOpenAdvice] = useState(false);

  const handleFormCloseAdvice = () => {
    setDialogOpenAdvice(false);
  };

  const handleFormOpen = () => {
    setIsDialogOpen(true);
  };


  const handleFormClose = () => {
    setIsDialogOpen(false);
  };
  return (
    <div className="flex gap-10 lg:gap-20 xl:gap-5 flex-col lg:pb-28 pb-9 border-t border-neutral-300 ">
      <div className="flex flex-col lg:flex-row justify-between lg:items-start lg:px-20 md:px-6 px-4 pt-12 lg:pt-16">
        <div className="flex gap-1 ld:gap-12 flex-col lg:max-w-[700px]">
          <div>
            <h1
              className="text-[26px] xs:text-[30px] md:text-[50px] lg:text-[55px] tracking-tight text-center lg:text-start font-bold leading-[1.2] md:leading-[60px] mx-auto lg:mx-0"
              style={{
                fontSize: "clamp(24px, 5vw, 55px)",
                maxWidth: "700px",
                whiteSpace: "normal",
              }}
            >
              We make Education Loans
              <br className="lg:hidden" /> Easy & Transparent
            </h1>

            <h2
              className="text-gradient md:text-[40px] text-xl text-center lg:text-start  md:leading-[60px] py-6"
              style={{
                lineHeight: "1.2",
                fontSize: "clamp(18px, 6vw, 40px)",
              }}
            >
              From Application to Approval
            </h2>
          </div>
          <p className="text-secondary-100 font-bold text-xs md:text-xl text-center lg:text-start">
            Find the best ed loans for students and working professionals <br className='hidden xl:block' />
            starting at 9.25%
          </p>

          <button
            style={{
              background: "linear-gradient(180deg, #390342 0%, #021339 100%)",
            }}
            onClick={() => setDialogOpenAdvice(true)}
            className="relative opacity-0 lg:opacity-100 pointer-events-none lg:mt-6 lg:pointer-events-auto  flex h-[50px] max-w-64 px-8 font-bold items-center justify-center rounded-full overflow-hidden text-white shadow-2xl transition-all 
               before:absolute before:h-0 before:w-0 before:rounded-full before:bg-transparent before:duration-500 before:ease-out 
               hover:shadow-purple-600 hover:before:h-56 hover:before:w-64 hover:before:bg-[linear-gradient(90deg,#da00ff,#4479ce)]"
          >
            <span className="relative z-10">Get Free Loan Advice</span>
          </button>
        </div>
        <div className=" lg:mt-0 flex  flex-col items-center gap-1">
          <Image
            src={
              "https://res.cloudinary.com/dydvnnl6r/image/upload/v1740401777/explore-more/ojpcyvjj17en67qw2glm.png"
            }
            width={500}
            height={432}
            alt="banner-image"
            priority
            placeholder="blur"
            blurDataURL="https://res.cloudinary.com/dydvnnl6r/image/upload/v1740401777/explore-more/ojpcyvjj17en67qw2glm.png"
            className="hidden md:block"
          />
          <Image
            src={
              "https://res.cloudinary.com/dydvnnl6r/image/upload/q_auto,f_auto,h_272,w_300/explore-more/ojpcyvjj17en67qw2glm.png"
            }
            width={300}
            height={272}
            alt="banner-image"
            priority
            placeholder="blur"
            blurDataURL="https://res.cloudinary.com/dydvnnl6r/image/upload/q_auto,f_auto,h_272,w_300/explore-more/ojpcyvjj17en67qw2glm.png"
            className="block md:hidden mb-12"
          />
          <button
            style={{
              background: "linear-gradient(180deg, #390342 0%, #021339 100%)",
            }}
            onClick={() => setDialogOpenAdvice(true)}
            className="relative opacity-100 lg:opacity-0 md:mt-6 flex h-[50px] max-w-64 px-8 font-bold items-center justify-center rounded-full overflow-hidden text-white shadow-2xl transition-all 
               before:absolute before:h-0 before:w-0 before:rounded-full before:bg-transparent before:duration-500 before:ease-out 
               hover:shadow-purple-600 hover:before:h-56 hover:before:w-64 hover:before:bg-[linear-gradient(90deg,#da00ff,#4479ce)]"
          >
            <span className="relative z-10">Get Free Loan Advice</span>
          </button>
        </div>
      </div>
      <div className="px-4 md:px-28 grid grid-cols-2 lg:grid-cols-4 justify-between lg:gap-16 gap-2">
        {["Payback tenure of 8-15 years", "Loan approval in 48 hours", "Save upto 8-10 lakhs", "Unsecured loans upto INR 1.5 Cr"].map((text, index) => (
          <button
            key={index}
            className="py-2.5 px-4 bg-white border-gradient rounded-md text-black md:text-base text-xs hover:scale-105 transition-custom ease-in-out"
            onClick={handleFormOpen}
          >
            {text}
          </button>
        ))}

        {/* ClaimFormDialog */}
        <ClaimFormDialog
          isShow={isDialogOpen}
          onClose={handleFormClose}
          prize="Loan Offers"
          onClickName="Education loan Page Banner buttons"
          leadBySource={typeof window !== "undefined" ? window.location.href : "fallback-url"}
        />
        <ClaimFormDialog
          isShow={isDialogOpenAdvice}
          onClose={handleFormCloseAdvice}
          prize={"Free Loan Advice"}
          leadBySource={typeof window !== "undefined" ? window.location.href : "fallback-url"}
          onClickName="Education loan Page free-loan-advice"
        />
      </div>
    </div>
  );
}
