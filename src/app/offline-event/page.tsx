import Footer from '@/components/common/Footer'
import NavBar from '@/components/offline-event/NavBar'
import OfflineEvent from '@/components/offline-event/OfflineEvent'
import React from 'react'

export default function page() {
    return (
        <div>
            <NavBar>
                <div className='home-page'>
                    <OfflineEvent />
                </div>

            </NavBar>
        </div>
    )
}
