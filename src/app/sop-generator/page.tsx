import React from "react";
import Footer from "@/components/common/Footer";
import Nav from "@/components/common/Nav";
import Banner from "@/components/common/Banner";
import Steps from "@/components/sop-generator/Steps";
import YourSop from "@/components/sop-generator/YourSop";
import type { Metadata } from "next";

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
            <Banner
                title={<>SOP Generator</>}
                description={<>Easily generate a statement of purpose for University applications</>}
                imageSrc="https://res.cloudinary.com/dydvnnl6r/image/upload/w_320,h_320/tools/our-tools/f7tpb1z6735qmxoozxij.svg"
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
