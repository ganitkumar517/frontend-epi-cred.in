import React from "react";
import BankAccount from "@/components/services/bank-account/page";
import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Open a Student Bank Account – Easy & Hassle-Free Process",
    description:
        "Open a student bank account with ease for studying in India or abroad. Compare banking options, benefits, and requirements to manage your finances efficiently with EpiCred.",
    openGraph: {
        title: "Open a Student Bank Account – Easy & Hassle-Free Process",
        description:
            "Open a student bank account with ease for studying in India or abroad. Compare banking options, benefits, and requirements to manage your finances efficiently with EpiCred.",
        type: "website",
        images: [
            {
                url: "https://res.cloudinary.com/dydvnnl6r/image/upload/v1741585852/og-images/bzaeyfwznjsb92msfao1.png",
                alt: "Open a Student Bank Account",
            },
        ],
    },
    alternates: {
        canonical: "https://epicred.in/services/bank-account",
    },
};

export default function Page() {
    return <BankAccount />;
}
