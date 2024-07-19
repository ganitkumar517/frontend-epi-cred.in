import ValidationAndSuspense from '@/app/utils/ValidationAndSuspense'
import React from 'react'

export default function page() {
    return (
        <ValidationAndSuspense path='/dashboard/track-services'>
            <div>track-service</div>
        </ValidationAndSuspense>

    )
}
