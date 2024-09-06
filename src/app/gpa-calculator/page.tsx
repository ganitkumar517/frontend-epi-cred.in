import Nav from "@/components/common/Nav";
import Gpa_Calculator from "@/components/gpa-calculator/Gpa_Calculator";
import Footer from "@/components/common/Footer";
import Banner from "@/components/gpa-calculator/Banner";
import FAQ from "@/components/home/FAQ";
// import FAQ from "@/components/gpa-calculator/FAQ";

export default function page() {
    return (

        <Nav>
            <div className="home-page">
                <Banner />
                <Gpa_Calculator />
                <FAQ />
            </div>
            <Footer />
        </Nav>

    )
}