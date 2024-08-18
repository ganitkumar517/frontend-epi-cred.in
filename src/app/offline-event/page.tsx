import AboutConference from '@/components/offline-event/AboutConference'
import ConferenceSchedule from '@/components/offline-event/ConferenceSchedule'
import ContactUs from '@/components/offline-event/ContactUs'
import Footer from '@/components/offline-event/Footer'
import NavBar from '@/components/offline-event/NavBar'
import OfflineEvent from '@/components/offline-event/OfflineEvent'
import Speakers from '@/components/offline-event/Speakers'
import React from 'react'

export default function page() {
    return (
        <div>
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
