import AboutConference from '@/components/offline-events/AboutConference'
import ConferenceSchedule from '@/components/offline-events/ConferenceSchedule'
import ContactUs from '@/components/offline-events/ContactUs'
import Footer from '@/components/offline-events/Footer'
import NavBar from '@/components/offline-events/NavBar'
import OfflineEvent from '@/components/offline-events/OfflineEvent'
import Speakers from '@/components/offline-events/Speakers'
import React from 'react'

export default function page() {
    return (
        <div style={{ backgroundImage: "url('/image/offline-event-background.svg')" }}>
            <NavBar>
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
