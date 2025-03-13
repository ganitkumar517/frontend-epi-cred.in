import Nav from "@/components/common/Nav";
import Gpa_Calculator from "@/components/gpa-calculator/Gpa_Calculator";
import Footer from "@/components/common/Footer";
import Banner from '../../components/common/Banner'
import FAQ from "@/components/home/FAQ";


export default function page() {
    return (

        <Nav>
            <head>
                <title>Epicred GPA Calculator - Calculate Your GPA Easily</title>
                <meta
                    name="description"
                    content="Calculate your GPA quickly with Epicred's GPA Calculator. Track your academic performance and improve your grades with accurate results."
                />
                <meta
                    property="og:title"
                    content="Epicred GPA Calculator - Calculate Your GPA Easily"
                />
                <meta property="og:image" content="https://res.cloudinary.com/dydvnnl6r/image/upload/v1741584589/og-images/bmxgn1jbnzvo3mmzc8sx.png"/>
                <meta
                    property="og:description"
                    content="Calculate your GPA quickly with Epicred's GPA Calculator. Track your academic performance and improve your grades with accurate results."
                />
                <meta property="og:type" content="website" />
                <link rel="canonical" href="https://epicred.in/gpa-calculator" />
            </head>
            <div className="home-page">
                <Banner title={<>GPA Converter</>}
                    description={<>Quickly calculate your GPA to track academic performance.</>}
                    imageSrc="https://res.cloudinary.com/dydvnnl6r/image/upload/w_320,h_320/services/lylbhaw1vxsxga6wyrik.svg"
                />
                <Gpa_Calculator />
                <FAQ topic="gpa-calculator" />
            </div>
            <Footer />
        </Nav>

    )
}