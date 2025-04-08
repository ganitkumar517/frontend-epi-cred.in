import React from "react";
import Page from "@/components/services/domestic-loan/page";
import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Get a Domestic Education Loan in India",
    description:
        "Secure a domestic education loan in India with competitive interest rates. Compare banks and get the best loan options.",
    openGraph: {
        title: "Get a Domestic Education Loan in India",
        description:
            "Secure a domestic education loan in India with competitive interest rates. Compare banks and get the best loan options.",
        type: "website",
        images: [
            {
                url: "https://res.cloudinary.com/dydvnnl6r/image/upload/v1741584715/og-images/vcmxyfk6abiplllzk2pq.png",
                alt: "Domestic Education Loan",
            },
        ],
    },
    alternates: {
        canonical: "https://epicred.in/services/domestic-education-loan",
    },
};

export default function DomesticEducationLoanPage() {
    return <Page />;
}
