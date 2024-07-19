import ValidationAndSuspense from '@/app/utils/ValidationAndSuspense'
import React from 'react'

export default function page() {
    return (
        <ValidationAndSuspense path='/dashboard/profile'>
            <div>profile</div>
        </ValidationAndSuspense>
    )
}
