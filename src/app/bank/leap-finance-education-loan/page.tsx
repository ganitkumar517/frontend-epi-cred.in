import React from 'react'
import Leap from '@/components/bank-page/leap/page'
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Leap Finance Education Loan - International Student Loans",
  description:
    "Learn about Leap Finance education loans tailored for international students. Understand the benefits, eligibility, and how to apply for funding without collateral.",
  openGraph: {
    title: "Leap Finance Education Loan - International Student Loans",
    description:
      "Learn about Leap Finance education loans tailored for international students. Understand the benefits, eligibility, and how to apply for funding without collateral.",
    type: "website",
    images: [
      {
        url: "/bank-logo/leap.png",
        alt: "Leap Finance Education Loan - International Student Loans",
      },
    ],
  },
  alternates: {
    canonical: "https://epicred.in/bank/leap-finance-education-loan",
  },
};

export default function page() {
  return <Leap />
}
