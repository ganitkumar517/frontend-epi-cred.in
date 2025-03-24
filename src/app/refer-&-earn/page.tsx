import React from "react";
import Nav from "@/components/common/Nav";
import Footer from "@/components/common/Footer";
import ReferBanner from "@/components/refer-earn/ReferBanner";
import HowItWork from "@/components/refer-earn/HowItWork";
import TermsCondition from "@/components/refer-earn/TermsCondition";
import ReferLink from "@/components/refer-earn/ReferLink";
import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Refer & Earn with EpiCred – Help Friends, Get Rewarded!",
    description:
        "Refer friends to EpiCred and earn exciting rewards! Help them secure the best education loan for studying in India or abroad while you enjoy exclusive benefits. Start referring now!",
    openGraph: {
        title: "Refer & Earn with EpiCred – Help Friends, Get Rewarded!",
        description:
            "Refer friends to EpiCred and earn exciting rewards! Help them secure the best education loan for studying in India or abroad while you enjoy exclusive benefits. Start referring now!",
        type: "website",
        images: [
            {
                url: "https://res.cloudinary.com/dydvnnl6r/image/upload/v1741584377/og-images/kltzyifb6xmnyp8eozbj.png",
                alt: "Refer & Earn",
            },
        ],
    },
    alternates: {
        canonical: "https://epicred.in/refer-&-earn",
    },
};

export default function Page() {
    return (
        <div className="home-page">
            <Nav>
            <ReferBanner />
            <ReferLink />
            <HowItWork />
            <TermsCondition />
            <Footer />
            </Nav>
        </div>
    );
}
