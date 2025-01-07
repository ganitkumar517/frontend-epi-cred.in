"use client";

import React from "react";
import Content from "./Content";
import Image from "next/image";
const ChatIcon =
  "https://res.cloudinary.com/dydvnnl6r/image/upload/v1735553087/services/kuqabh5vrb3rqacdnl54.svg";

export default function ExploreChat() {
  const handleWhatsAppClick = () => {
    const whatsappMessage = `https://wa.me/918968839609?text=Hello%20Epicred%2C%20I%20would%20like%20to%20know%20more%20about%20your%20services.`;
    window.location.href = whatsappMessage;
  };

  const contentData = {
    headings: {
      heading1: "Your Education",
      heading2: "Financing Partner on WhatsApp",
    },
    items: [
      "Get genuine scholarships and the best loan deals instantly.",
      "Access expert guidance on loan refinancing and repayment options.",
      "Explore health insurance and other financial support services.",
      "Chat anytime—personalized help just a message away!",
    ],
    buttons: [
      {
        text: "Start a Chat",
        onClick: handleWhatsAppClick,
      },
    ],
  };
  return (
    <div
      className="bg-white flex lg:flex-row flex-col justify-between items-center sm:gap-20 gap-6 sm:px-20 px-7 py-16"
      style={{ backgroundImage: "url('/image/HowItWorkBackground.svg')" }}
    >
      <Image
        className="w-[300px] h-[300px] order-1 lg:order-2"
        width={200}
        height={200}
        alt="EpiCred-chat-icon"
        src={ChatIcon}
      />
      <div className="order-2 lg:order-1">
        <Content contentData={contentData} />
      </div>
    </div>
  );
}
