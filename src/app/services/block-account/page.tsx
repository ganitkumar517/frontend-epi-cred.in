import React from "react";
import BlockAccount from "@/components/services/blocked-account/page";
import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Blocked Account for Germany – Secure Your Student Visa Faster",
    description:
        "Open a blocked account for studying in Germany. Meet visa requirements, access top banks, and manage your funds easily with EpiCred’s trusted services.",
    openGraph: {
        title: "Blocked Account for Germany – Secure Your Student Visa Faster",
        description:
            "Open a blocked account for studying in Germany. Meet visa requirements, access top banks, and manage your funds easily with EpiCred’s trusted services.",
        type: "website",
        images: [
            {
                url: "https://res.cloudinary.com/dydvnnl6r/image/upload/v1741584687/og-images/hjpuskq5ftvcsnon5pdm.png",
                alt: "Blocked Account for Germany",
            },
        ],
    },
    alternates: {
        canonical: "https://epicred.in/services/block-account",
    },
};

export default function Page() {
    return <BlockAccount />;
}
