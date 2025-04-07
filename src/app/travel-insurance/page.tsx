import React from "react";
import TravelInsurance from "@/components/services/travel-insurance/page";
import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Get Travel Insurance for Studying Abroad",
    description:
        "Protect your journey with the best student travel insurance. Cover medical emergencies, trip cancellations, and lost baggage.",
    openGraph: {
        title: "Get Travel Insurance for Studying Abroad",
        description:
            "Protect your journey with the best student travel insurance. Cover medical emergencies, trip cancellations, and lost baggage.",
        type: "website",
        images: [
            {
                url: "https://res.cloudinary.com/dydvnnl6r/image/upload/v1741585847/og-images/jv1rhzlpxiji4blfkxwq.png",
                alt: "Get Travel Insurance for Studying Abroad",
            },
        ],
    },
    alternates: {
        canonical: "https://epicred.in/services/travel-insurance",
    },
};

export default function TravelInsurancePage() {
    return<div>

        <TravelInsurance />;
    </div>
}
