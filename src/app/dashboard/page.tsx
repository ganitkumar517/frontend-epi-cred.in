import React from 'react'
import ValidationAndSuspense from '../utils/ValidationAndSuspense'

export default function page() {
    return (
        <ValidationAndSuspense path="/dashboard">
            <div>page</div>
        </ValidationAndSuspense>
    )
}
