import React from "react";
import Nav from "@/components/common/Nav";
import Card from "@/components/webinars/Card";
import CheckoutResources from "@/components/webinars/CheckoutResources";
import ContactUs from "@/components/webinars/ContactUs";
import Footer from "@/components/webinars/Footer";
import Invite from "@/components/webinars/Invite";
import JoinUs from "@/components/webinars/JoinUs";
import Webinar from "@/components/webinars/Webinar";
import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Free Study Abroad Webinars",
    description:
        "Join our expert-led webinars on study abroad financing, admissions, scholarships, and more. Register now for free sessions.",
    openGraph: {
        title: "Free Study Abroad Webinars",
        description:
            "Join our expert-led webinars on study abroad financing, admissions, scholarships, and more. Register now for free sessions.",
        type: "website",
        images: [
            {
                url: "https://res.cloudinary.com/dydvnnl6r/image/upload/v1741584377/og-images/kltzyifb6xmnyp8eozbj.png",
                alt: "Free Study Abroad Webinars",
            },
        ],
    },
    alternates: {
        canonical: "https://epicred.in/webinars",
    },
};

export default function Page() {
    return (
        <Nav>
            <div className="home-page relative">
                <Webinar />
                <Card />
                <CheckoutResources />
                <JoinUs />
                <ContactUs />
                <Invite />
            </div>
            <Footer />
        </Nav>
    );
}
