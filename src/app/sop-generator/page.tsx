import React from "react";
import type { Metadata } from "next";
import SOP from "@/components/sop-generator/page";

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
       <SOP/>
    );
}
