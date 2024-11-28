import Nav from "@/components/common/Nav";
import Gpa_Calculator from "@/components/gpa-calculator/Gpa_Calculator";
import Footer from "@/components/common/Footer";
import Banner from '../../components/common/Banner'
import FAQ from "@/components/home/FAQ";


export default function page() {
    return (

        <Nav>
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