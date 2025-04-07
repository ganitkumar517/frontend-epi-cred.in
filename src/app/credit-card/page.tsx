import React from "react";
import CreditCard from "@/components/services/credit-card/page";
import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Get a Credit Card in the USA – Best Options for Students & Expats",
    description:
        "Explore the best credit card options in the USA for students and expats. Compare benefits, eligibility, and rewards to manage your finances smartly with EpiCred.",
    openGraph: {
        title: "Get a Credit Card in the USA – Best Options for Students & Expats",
        description:
            "Explore the best credit card options in the USA for students and expats. Compare benefits, eligibility, and rewards to manage your finances smartly with EpiCred.",
        type: "website",
        images: [
            {
                url: "https://res.cloudinary.com/dydvnnl6r/image/upload/v1741584703/og-images/f741grrvbftedryy9xwe.png",
                alt: "Credit Card for Students & Expats",
            },
        ],
    },
    alternates: {
        canonical: "https://epicred.in/services/credit-card",
    },
};

export default function Page() {
    return <CreditCard />;
}
