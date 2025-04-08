import React from "react";
import Gic from "@/components/services/gic/page";
import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Secure GIC for Canada Student Visa",
    description:
        "Open a Guaranteed Investment Certificate (GIC) account for Canada study visa. Get expert assistance for a seamless process.",
    openGraph: {
        title: "Secure GIC for Canada Student Visa",
        description:
            "Open a Guaranteed Investment Certificate (GIC) account for Canada study visa. Get expert assistance for a seamless process.",
        type: "website",
        images: [
            {
                url: "https://res.cloudinary.com/dydvnnl6r/image/upload/v1741585654/og-images/ixo1oebddgy7uihh7ucf.png",
                alt: "Secure GIC for Canada Student Visa",
            },
        ],
    },
    alternates: {
        canonical: "https://epicred.in/services/gic",
    },
};

export default function GicPage() {
    return <Gic />;
}
