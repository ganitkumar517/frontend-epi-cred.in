import React from "react";
import Page from "@/components/services/international-sim-card/page";
import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Best SIM Card for Studying Abroad",
    description:
        "Stay connected with the best SIM card options for international students. Get affordable plans with global coverage.",
    openGraph: {
        title: "Best SIM Card for Studying Abroad",
        description:
            "Stay connected with the best SIM card options for international students. Get affordable plans with global coverage.",
        type: "website",
        images: [
            {
                url: "https://res.cloudinary.com/dydvnnl6r/image/upload/v1741585820/og-images/lgt1pv7iqdy2mc7qljzi.png",
                alt: "Best SIM Card for Studying Abroad",
            },
        ],
    },
    alternates: {
        canonical: "https://epicred.in/services/sim-card",
    },
};

export default function SimCardPage() {
    return <Page />;
}
