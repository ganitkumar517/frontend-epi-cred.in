import InterestCalculator from "@/components/interest-calculator/page";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Interest Calculator - Calculate Loan Interest Easily",
  description:
    "Use our interest calculator to estimate education loan interest. Get clarity on repayment plans and financial commitments.",
  openGraph: {
    title: "Interest Calculator - Calculate Loan Interest Easily",
    description:
      "Use our interest calculator to estimate education loan interest. Get clarity on repayment plans and financial commitments.",
    type: "website",
    images: [
      {
        url: "https://res.cloudinary.com/dydvnnl6r/image/upload/v1741584523/og-images/cs0sdtkjhdttwkopjg4q.png",
        alt: "Interest Calculator - Calculate Loan Interest Easily",
      },
    ],
  },
  alternates: {
    canonical: "https://epicred.in/interest-calculator",
  },
};

export default function Page() {
  return <InterestCalculator />;
}


