import React from "react";
import TimeZone from "@/components/time-zone-converter/page";
import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Time Zone Converter - Check Global Time Differences",
    description: "Easily convert time zones and schedule meetings across different countries. Get accurate time conversions instantly.",
    openGraph: {
        title: "Time Zone Converter - Check Global Time Differences",
        description: "Easily convert time zones and schedule meetings across different countries. Get accurate time conversions instantly.",
        type: "website",
        images: [
            {
                url: "https://res.cloudinary.com/dydvnnl6r/image/upload/v1741584670/og-images/z3toav1cbx8gnfqr4c0s.png",
                alt: "Time Zone Converter",
            },
        ],
    },
    alternates: {
        canonical: "https://epicred.in/time-zone-converter",
    },
};

export default function Page() {
    return <TimeZone />;
}
