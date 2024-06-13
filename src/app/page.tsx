import Image from "next/image";
import Nav from "./layout/Nav";
import LandingPage from '../app/home/page'
import Footer from "./layout/Footer";

export default function Home() {
  return (
    <div>
      <Nav>
        <LandingPage />
      </Nav>
      <Footer />
    </div>
  );
}
