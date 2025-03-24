import React from "react";
import RoiCalculator from "@/components/roi-calculator/page";
import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "ROI Calculator – Evaluate Your Education Investment Returns",
    description:
        "Calculate the return on investment (ROI) for your education. Compare study costs with potential earnings to make informed financial decisions with EpiCred.",
    openGraph: {
        title: "ROI Calculator – Evaluate Your Education Investment Returns",
        description:
            "Calculate the return on investment (ROI) for your education. Compare study costs with potential earnings to make informed financial decisions with EpiCred.",
        type: "website",
        images: [
            {
                url: "https://res.cloudinary.com/dydvnnl6r/image/upload/v1741584633/og-images/hn1wd56o1n3kndw7bxi7.png",
                alt: "ROI Calculator",
            },
        ],
    },
    alternates: {
        canonical: "https://epicred.in/roi-calculator",
    },
};

export default function Page() {
    return <RoiCalculator />;
}
