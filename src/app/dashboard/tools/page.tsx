import ValidationAndSuspense from '@/app/utils/ValidationAndSuspense'
import React from 'react'

export default function page() {
    return (
        <ValidationAndSuspense path="/dashboard/tools">
            <div>tools</div>
        </ValidationAndSuspense>
    )
}
