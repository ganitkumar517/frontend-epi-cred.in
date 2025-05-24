import React from "react";
import HealthInsurance from "@/components/services/health-insurance/page";
import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Medical Insurance for Indian Students Studying Abroad | Complete Guide 2025",
    description:
        "Planning to study abroad? Learn why medical insurance is essential for Indian students, what it covers, top providers, and how to choose the best plan in 2025.",
    openGraph: {
        title: "Medical Insurance for Indian Students Studying Abroad | Complete Guide 2025",
        description:
            "Planning to study abroad? Learn why medical insurance is essential for Indian students, what it covers, top providers, and how to choose the best plan in 2025.",
        type: "website",
        images: [
            {
                url: "https://res.cloudinary.com/dydvnnl6r/image/upload/v1741585795/og-images/dqsbhogrsgwiogjdbnnh.png",
                alt: "Get Student Health Insurance Abroad",
            },
        ],
    },
    alternates: {
        canonical: "https://epicred.in/health-insurance",
    },
};

export default function HealthInsurancePage() {
    return <HealthInsurance />;
}
