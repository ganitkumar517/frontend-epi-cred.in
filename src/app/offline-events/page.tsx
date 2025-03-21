import AboutConference from "@/components/offline-events/AboutConference";
import ConferenceSchedule from "@/components/offline-events/ConferenceSchedule";
import ContactUs from "@/components/offline-events/ContactUs";
import NavBar from "@/components/offline-events/NavBar";
import OfflineEvent from "@/components/offline-events/OfflineEvent";
import Speakers from "@/components/offline-events/Speakers";
import Footer from "@/components/webinars/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Offline Events – Connect & Explore Education Opportunities",
    description:
        "Join EpiCred’s offline events to learn about education loans, study abroad options, and financial planning. Meet experts, network, and make informed decisions!",
    openGraph: {
        title: "Offline Events – Connect & Explore Education Opportunities",
        description:
            "Join EpiCred’s offline events to learn about education loans, study abroad options, and financial planning. Meet experts, network, and make informed decisions!",
        type: "website",
        images: [
            {
                url: "https://res.cloudinary.com/dydvnnl6r/image/upload/v1741584377/og-images/kltzyifb6xmnyp8eozbj.png",
                alt: "Offline Event",
            },
        ],
    },
    alternates: {
        canonical: "https://epicred.in/offline-events",
    },
};

export default function Page() {
    return (
        <div
            style={{
                backgroundImage: "url('/image/offline-event-background.svg')",
            }}
        >
            <NavBar>
                <div className="home-page">
                    <OfflineEvent />
                    <AboutConference />
                    <Speakers />
                    <ConferenceSchedule />
                    <ContactUs />
                </div>
                <Footer />
            </NavBar>
        </div>
    );
}
