'use client'
import Nav from "./layout/Nav";
import LandingPage from '../app/home/page'
import Footer from "./layout/Footer";
import 'animate.css/animate.min.css';
import { useEffect, useLayoutEffect } from "react";
import WOW from 'wowjs';

export default function Home() {

  useLayoutEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    const wow = new WOW.WOW({
      boxClass: 'wow',
      animateClass: 'animated',
      offset: 0,
      mobile: true,
      live: true
    });
    wow.init();
  }, []);
  return (
    <div>
      <Nav>
        <LandingPage />
        <Footer />
      </Nav>
    </div>
  );
}
