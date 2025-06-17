import React from 'react'
import Incred from '@/components/bank-page/incred/page'
import type { Metadata } from "next";


export const metadata: Metadata = {
  title: "InCred Education Loan - Empowering Student Dreams",
  description:
    "Learn about InCred education loans designed to support students aiming for quality education. Find details on loan amounts, repayment terms, and how to apply.",
  openGraph: {
    title: "InCred Education Loan - Empowering Student Dreams",
    description:
      "Learn about InCred education loans designed to support students aiming for quality education. Find details on loan amounts, repayment terms, and how to apply.",
    type: "website",
    images: [
      {
        url: "https://res.cloudinary.com/dydvnnl6r/image/upload/w_320,h_320/bank-logo/yoi8mxxirehskpdt32y7.svg",
        alt: "InCred Education Loan - Empowering Student Dreams",
      },
    ],
  },
  alternates: {
    canonical: "https://epicred.in/bank/incred-education-loan",
  },
};

export default function page() {
  return <Incred />
}

