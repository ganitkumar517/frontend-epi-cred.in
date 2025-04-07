import React from "react";
import HealthInsurance from "@/components/services/health-insurance/page";
import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Get Student Health Insurance Abroad",
    description:
        "Secure your health while studying abroad with the best international student health insurance plans. Compare and apply today.",
    openGraph: {
        title: "Get Student Health Insurance Abroad",
        description:
            "Secure your health while studying abroad with the best international student health insurance plans. Compare and apply today.",
        type: "website",
        images: [
            {
                url: "https://res.cloudinary.com/dydvnnl6r/image/upload/v1741585795/og-images/dqsbhogrsgwiogjdbnnh.png",
                alt: "Get Student Health Insurance Abroad",
            },
        ],
    },
    alternates: {
        canonical: "https://epicred.in/services/health-insurance",
    },
};

export default function HealthInsurancePage() {
    return <HealthInsurance />;
}
