import React from "react";
import ForexCard from "@/components/services/forexCard/page";
import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Best Forex Card for International Students",
    description:
        "Find the best forex card for students studying abroad. Enjoy low fees, global acceptance, and secure transactions.",
    openGraph: {
        title: "Best Forex Card for International Students",
        description:
            "Find the best forex card for students studying abroad. Enjoy low fees, global acceptance, and secure transactions.",
        type: "website",
        images: [
            {
                url: "https://res.cloudinary.com/dydvnnl6r/image/upload/v1741584746/og-images/p3boa8gg1w6ge38qproa.png",
                alt: "Forex Card for Students",
            },
        ],
    },
    alternates: {
        canonical: "https://epicred.in/services/forex-card",
    },
};

export default function ForexCardPage() {
    return <ForexCard />;
}
