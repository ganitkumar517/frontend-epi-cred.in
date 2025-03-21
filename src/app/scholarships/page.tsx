import React from "react";
import Scholarship from "@/components/services/scholarship/page";
import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Find Scholarships for Studying Abroad",
    description:
        "Discover the best scholarships for international students. Apply for financial aid to reduce your study abroad expenses.",
    openGraph: {
        title: "Find Scholarships for Studying Abroad",
        description:
            "Discover the best scholarships for international students. Apply for financial aid to reduce your study abroad expenses.",
        type: "website",
        images: [
            {
                url: "https://res.cloudinary.com/dydvnnl6r/image/upload/v1741585808/og-images/gfjflqrdc2valb55ppbe.png",
                alt: "Find Scholarships for Studying Abroad",
            },
        ],
    },
    alternates: {
        canonical: "https://epicred.in/scholarships",
    },
};

export default function Page() {
    return <Scholarship />;
}
