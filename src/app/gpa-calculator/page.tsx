import Nav from "@/components/common/Nav";
import Gpa_Calculator from "@/components/gpa-calculator/Gpa_Calculator";
import Footer from "@/components/common/Footer";
import Banner from "@/components/common/Banner";
import FAQ from "@/components/home/FAQ";
import type { Metadata } from "next";
import ToolBanner from "@/components/common/ToolBanner";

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
            <Nav >
            <div className="home-page">
            <ToolBanner
            title="GPA CALCULATOR"
            listItems={[
              "Supports Multiple Grading Systems",
              "Instant & Reliable Calculations",
              "Easy-to-Use Interface",
              "Ideal for Study Abroad Applications",
            ]}
            button1Text="Calculate Now"
            rightImageSrc="/refer-earn/banner-pic.png"
            absoluteImageSrc="/refer-earn/gpa.png"
            absoluteImageWidth={700}
            absoluteImageHeight={700}
          />
                <Gpa_Calculator />
                <FAQ topic="gpa-calculator" />
            </div>
            <Footer />
            </Nav>
        </>
    );
}
