import React from "react";
import AbroadLoanPage from "@/components/services/abroad-loan/page";
import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Education Loan for Studying Abroad – Fund Your Global Education",
    description:
        "Explore the best education loan options for studying abroad. Compare interest rates, eligibility, and repayment plans to finance your international education with EpiCred.",
    openGraph: {
        title: "Education Loan for Studying Abroad – Fund Your Global Education",
        description:
            "Explore the best education loan options for studying abroad. Compare interest rates, eligibility, and repayment plans to finance your international education with EpiCred.",
        type: "website",
        images: [
            {
                url: "https://res.cloudinary.com/dydvnnl6r/image/upload/v1741585869/og-images/w2yzamubujxnuiqyoeyp.png",
                alt: "Education Loan for Studying Abroad",
            },
        ],
    },
    alternates: {
        canonical: "https://epicred.in/services/abroad-education-loan",
    },
};

export default function Page() {
    return <AbroadLoanPage />;
}
