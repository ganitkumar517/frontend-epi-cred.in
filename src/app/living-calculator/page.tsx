import CostOfLiving from "@/components/cost-of-living/page";
import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Living Cost Calculator - Plan Your Study Abroad Budget",
    description:
        "Estimate your monthly expenses while studying abroad. Plan your finances effectively with our living cost calculator.",
    openGraph: {
        title: "Living Cost Calculator - Plan Your Study Abroad Budget",
        description:
            "Estimate your monthly expenses while studying abroad. Plan your finances effectively with our living cost calculator.",
        type: "website",
        images: [
            {
                url: "https://res.cloudinary.com/dydvnnl6r/image/upload/v1741584536/og-images/pect1fyvpwnsawcwnkc6.png",
                alt: "Living Cost Calculator",
            },
        ],
    },
    alternates: {
        canonical: "https://epicred.in/living-calculator",
    },
};

export default function Page() {
    return <CostOfLiving />;
}
