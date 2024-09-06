import React from 'react'
import TrackServicesTable from './TrackServicesTable'
import { trackServiceData } from './constant'
export default function TrackServices() {
    return (
        <div className='mt-6 pr-8 pb-6'>
            <div className='text-2xl font-bold'>Track Services</div>
            <div className='mt-11'>
                <TrackServicesTable trackServiceData={trackServiceData} />
            </div>
        </div>
    )
}
