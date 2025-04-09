import React from "react";
import Footer from "@/components/common/Footer";
import Nav from "@/components/common/Nav";
import Banner from "@/components/common/Banner";
import Steps from "@/components/sop-generator/Steps";
import YourSop from "@/components/sop-generator/YourSop";
import type { Metadata } from "next";
import ToolBanner from "@/components/common/ToolBanner";

export const metadata: Metadata = {
    title: "Free SOP Generator for Study Abroad",
    description: "Create a strong Statement of Purpose (SOP) with our free generator. Get expert tips to improve your university application.",
    openGraph: {
        title: "Free SOP Generator for Study Abroad",
        description: "Create a strong Statement of Purpose (SOP) with our free generator. Get expert tips to improve your university application.",
        type: "website",
        images: [
            {
                url: "https://res.cloudinary.com/dydvnnl6r/image/upload/v1741585829/og-images/eau8ld9it3o6caxrdgud.png",
                alt: "SOP Generator",
            },
        ],
    },
    alternates: {
        canonical: "https://epicred.in/sop-generator",
    },
};

export default function Page() {
    return (
        <Nav>
            <ToolBanner
                       title="SOP GENERATOR"
                       listItems={[
                         "AI-powered SOP creation",
                         "Personalized and structured format",
                         "Saves time and effort",
                         "Ready-to-use drafts",
                       ]}
                       button1Text="Calculate ROI"
                       rightImageSrc="/refer-earn/banner-pic.png"
                       absoluteImageSrc="/refer-earn/sop.png"
                       absoluteImageWidth={500}
                       absoluteImageHeight={500}
                     />
            <div className="block lg:flex justify-center">
                <div className="mx-auto">
                    <Steps />
                </div>
            </div>
            <Footer />
        </Nav>
    );
}
