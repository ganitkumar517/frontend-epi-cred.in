
import type { Metadata } from "next";
import GPA from '@/components/gpa-calculator/page'


export const metadata: Metadata = {
    title: "Epicred GPA Calculator - Calculate Your GPA Easily",
    description:
        "Calculate your GPA quickly with Epicred's GPA Calculator. Track your academic performance and improve your grades with accurate results.",
    openGraph: {
        title: "Epicred GPA Calculator - Calculate Your GPA Easily",
        description:
            "Calculate your GPA quickly with Epicred's GPA Calculator. Track your academic performance and improve your grades with accurate results.",
        type: "website",
        images: [
            {
                url: "https://res.cloudinary.com/dydvnnl6r/image/upload/v1741584589/og-images/bmxgn1jbnzvo3mmzc8sx.png",
                alt: "GPA Calculator",
            },
        ],
    },
    alternates: {
        canonical: "https://epicred.in/gpa-calculator",
    },
};

export default function Page() {
    return (
        <>
           <GPA/>
        </>
    );
}
