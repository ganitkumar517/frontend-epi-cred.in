import BankAccount from '@/components/services/bank-account/page'
import React from 'react'

export default function page() {
    return (
        <div>
            <head>
                <title>Open a Student Bank Account – Easy & Hassle-Free Process</title>
                <meta
                    name="description"
                    content="Open a student bank account with ease for studying in India or abroad. Compare banking options, benefits, and requirements to manage your finances efficiently with EpiCred."
                />
                <meta
                    property="og:title"
                    content="Open a Student Bank Account – Easy & Hassle-Free Process"
                />
                <meta property="og:image" content="https://res.cloudinary.com/dydvnnl6r/image/upload/v1741585852/og-images/bzaeyfwznjsb92msfao1.png" />
                <meta
                    property="og:description"
                    content="Open a student bank account with ease for studying in India or abroad. Compare banking options, benefits, and requirements to manage your finances efficiently with EpiCred."
                />
                <meta property="og:type" content="website" />
                <link rel="canonical" href="https://epicred.in/services/bank-account" />
            </head>
            <BankAccount />
        </div>
    )
}
