import Image from "next/image";
import Nav from "./layout/Nav";
import LandingPage from '../app/home/page'

export default function Home() {
  return (
    <div>
      <Nav>
        <LandingPage />
      </Nav>
    </div>
  );
}
