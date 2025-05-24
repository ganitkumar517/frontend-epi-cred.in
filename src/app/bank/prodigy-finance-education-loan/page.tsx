import React from 'react'
import Prodigy from '@/components/bank-page/prodigy/page'
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Prodigy Finance Education Loan - International Student Loans",
  description:
    "Learn about Prodigy Finance education loans tailored for international students. Understand the benefits, eligibility, and how to apply for funding without collateral.",
  openGraph: {
    title: "Prodigy Finance Education Loan - International Student Loans",
    description:
      "Learn about Prodigy Finance education loans tailored for international students. Understand the benefits, eligibility, and how to apply for funding without collateral.",
    type: "website",
    images: [
      {
        url: "https://res.cloudinary.com/dydvnnl6r/image/upload/w_320,h_320/bank-logo/epqu5pelmvivkuyz495h.svg",
        alt: "Prodigy Finance Education Loan - International Student Loans",
      },
    ],
  },
  alternates: {
    canonical: "https://epicred.in/bank/prodigy-finance-education-loan",
  },
};

export default function page() {
  return <Prodigy />
}


