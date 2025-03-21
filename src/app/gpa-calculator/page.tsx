import Nav from "@/components/common/Nav";
import Gpa_Calculator from "@/components/gpa-calculator/Gpa_Calculator";
import Footer from "@/components/common/Footer";
import Banner from "@/components/common/Banner";
import FAQ from "@/components/home/FAQ";
import type { Metadata } from "next";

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
                <Banner
                    title={<>GPA Converter</>}
                    description={<>Quickly calculate your GPA to track academic performance.</>}
                    imageSrc="https://res.cloudinary.com/dydvnnl6r/image/upload/w_320,h_320/services/lylbhaw1vxsxga6wyrik.svg"
                />
                <Gpa_Calculator />
                <FAQ topic="gpa-calculator" />
            </div>
            <Footer />
            </Nav>
        </>
    );
}
