import React from 'react'
import Leap from '@/components/bank-page/leap/page'
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Leap Finance Education Loan - International Student Loans",
  description:
    "Learn how to apply for a Leap Finance Education Loan with ease. Explore step-by-step guidance on eligibility, required documents, interest rates, and more ",
  openGraph: {
    title: "Leap Finance Education Loan - International Student Loans",
    description:
      "Learn how to apply for a Leap Finance Education Loan with ease. Explore step-by-step guidance on eligibility, required documents, interest rates, and more .",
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
