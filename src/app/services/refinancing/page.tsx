import React from "react";
import Refinancing from "@/components/services/refinancing/page";
import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Education Loan Refinancing - Lower Your EMI",
    description:
        "Refinance your education loan for lower interest rates and reduced EMIs. Save money and manage repayments with ease.",
    openGraph: {
        title: "Education Loan Refinancing - Lower Your EMI",
        description:
            "Refinance your education loan for lower interest rates and reduced EMIs. Save money and manage repayments with ease.",
        type: "website",
        images: [
            {
                url: "https://res.cloudinary.com/dydvnnl6r/image/upload/v1741585806/og-images/b6vxkdd6vwdyletb1xoz.png",
                alt: "Education Loan Refinancing - Lower Your EMI",
            },
        ],
    },
    alternates: {
        canonical: "https://epicred.in/services/refinancing",
    },
};

export default function RefinancingPage() {
    return <Refinancing />;
}
