import Nav from "@/components/common/Nav";
import Card from "@/components/webinars/Card";
import CheckoutResources from "@/components/webinars/CheckoutResources";
import ContactUs from "@/components/webinars/ContactUs";
import Footer from "@/components/webinars/Footer";
import Invite from "@/components/webinars/Invite";
import JoinUs from "@/components/webinars/JoinUs";
import Webinar from "@/components/webinars/Webinar";
import React from "react";

const page = () => {
  return (
    <Nav>
      <head>
                <title>Free Study Abroad Webinars</title>
                <meta
                    name="description"
                    content="Join our expert-led webinars on study abroad financing, admissions, scholarships, and more. Register now for free sessions."
                />
                <meta
                    property="og:title"
                    content="Free Study Abroad Webinars"
                />
                <meta property="og:image" content="https://res.cloudinary.com/dydvnnl6r/image/upload/w_320,h_320/tools/our-tools/ru56jofa300126fxdp0i.svg"/>
                <meta
                    property="og:description"
                    content="Join our expert-led webinars on study abroad financing, admissions, scholarships, and more. Register now for free sessions."
                />
                <meta property="og:type" content="website" />
                <link rel="canonical" href="https://epicred.in/webinars" />
            </head>
      <div className="home-page relative">
        <Webinar />
        <Card />
        <CheckoutResources />
        <JoinUs />
        <ContactUs />
        <Invite />
      </div>
      <Footer />
    </Nav>
  );
};

export default page;

