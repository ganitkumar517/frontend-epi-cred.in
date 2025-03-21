import React from "react";
import Nav from "@/components/common/Nav";
import Footer from "@/components/common/Footer";
import PrivacyPolicy from "@/components/privacy-policy/PrivacyPolicy";
import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Privacy Policy – Your Data Security Matters | EpiCred",
    description:
        "Read EpiCred’s Privacy Policy to understand how we collect, use, and protect your personal information. Your privacy and data security are our top priorities.",
    openGraph: {
        title: "Privacy Policy – Your Data Security Matters | EpiCred",
        description:
            "Read EpiCred’s Privacy Policy to understand how we collect, use, and protect your personal information. Your privacy and data security are our top priorities.",
        type: "website",
        images: [
            {
                url: "https://res.cloudinary.com/dydvnnl6r/image/upload/v1741584377/og-images/kltzyifb6xmnyp8eozbj.png",
                alt: "Privacy Policy",
            },
        ],
    },
    alternates: {
        canonical: "https://epicred.in/privacy-policy",
    },
};

export default function Page() {
    return (
        <div>
            <Nav >
            <div className="home-page">
                <PrivacyPolicy />
            </div>
            <Footer />
            </Nav>
        </div>
    );
}
