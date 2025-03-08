import AboutConference from '@/components/offline-events/AboutConference'
import ConferenceSchedule from '@/components/offline-events/ConferenceSchedule'
import ContactUs from '@/components/offline-events/ContactUs'
import NavBar from '@/components/offline-events/NavBar'
import OfflineEvent from '@/components/offline-events/OfflineEvent'
import Speakers from '@/components/offline-events/Speakers'
import Footer from '@/components/webinars/Footer'
import React from 'react'

export default function page() {
    return (
        <div style={{ backgroundImage: "url('/image/offline-event-background.svg')" }}>
            <NavBar>
            <head>
                <title>Offline Events – Connect & Explore Education Opportunities</title>
                <meta
                    name="description"
                    content="Join EpiCred’s offline events to learn about education loans, study abroad options, and financial planning. Meet experts, network, and make informed decisions!"
                />
                <meta
                    property="og:title"
                    content="Offline Events – Connect & Explore Education Opportunities"
                />
                <meta property="og:image" content="https://res.cloudinary.com/dydvnnl6r/image/upload/w_374,h_473,c_scale,q_auto:best,f_auto/v1/image/fmpzi6pwxhggmqf0hk3e"/>
                <meta
                    property="og:description"
                    content="Join EpiCred’s offline events to learn about education loans, study abroad options, and financial planning. Meet experts, network, and make informed decisions!"
                />
                <meta property="og:type" content="website" />
                <link rel="canonical" href="https://epicred.in/offline-events" />
            </head>
                <div className='home-page'>
                    <OfflineEvent />
                    <AboutConference />
                    <Speakers />
                    <ConferenceSchedule />
                    <ContactUs />
                </div>
                <Footer />
            </NavBar>
        </div>
    )
}
