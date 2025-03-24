import React from "react";
import WeatherZone from "@/components/weather-abroad/page";
import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Check Weather Abroad - Plan Your Travel Smartly",
    description: "Get real-time weather updates for your study destination. Plan your travel and packing accordingly with accurate forecasts.",
    openGraph: {
        title: "Check Weather Abroad - Plan Your Travel Smartly",
        description: "Get real-time weather updates for your study destination. Plan your travel and packing accordingly with accurate forecasts.",
        type: "website",
        images: [
            {
                url: "https://res.cloudinary.com/dydvnnl6r/image/upload/v1741584377/og-images/kltzyifb6xmnyp8eozbj.png",
                alt: "Weather Abroad",
            },
        ],
    },
    alternates: {
        canonical: "https://epicred.in/weather-abroad",
    },
};

export default function Page() {
    return <WeatherZone />;
}
