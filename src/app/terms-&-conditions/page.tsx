import React from "react";
import Nav from "@/components/common/Nav";
import Footer from "@/components/common/Footer";
import TermsAndConditions from "@/components/terms-&-conditions/TermsAndConditions";
import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Terms & Conditions - Epicred Services",
    description:
        "Read Epicred's terms and conditions to understand our policies on education loans, financial services, and user agreements.",
    openGraph: {
        title: "Terms & Conditions - Epicred Services",
        description:
            "Read Epicred's terms and conditions to understand our policies on education loans, financial services, and user agreements.",
        type: "website",
        images: [
            {
                url: "https://res.cloudinary.com/dydvnnl6r/image/upload/v1741584377/og-images/kltzyifb6xmnyp8eozbj.png",
                alt: "Terms & Conditions - Epicred Services",
            },
        ],
    },
    alternates: {
        canonical: "https://epicred.in/terms-&-conditions",
    },
};

export default function Page() {
    return (
        <Nav>
            <div className="home-page">
                <TermsAndConditions />
            </div>
            <Footer />
        </Nav>
    );
}
