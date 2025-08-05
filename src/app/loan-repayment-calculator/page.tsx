import LoanRepayment from "@/components/loan-repayment/page";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Loan Repayment Calculator -Plan Your EMI",
  description:
    "Calculate your loan repayment schedule with our easy-to-use tool. Manage your finances better with precise EMI estimates.",
  openGraph: {
    title: "Loan Repayment Calculator -Plan Your EMI",
    description:
      "Calculate your loan repayment schedule with our easy-to-use tool. Manage your finances better with precise EMI estimates.",
    type: "website",
    images: [
      {
        url: "https://res.cloudinary.com/dydvnnl6r/image/upload/v1741584403/og-images/iny66wtj9iyhpknbazh7.png",
        alt: "Loan Repayment Calculator -Plan Your EMI",
      },
    ],
  },
  alternates: {
    canonical: "https://epicred.in/loan-repayment-calculator",
  },
};

export default function Page() {
  return <LoanRepayment />;
}

