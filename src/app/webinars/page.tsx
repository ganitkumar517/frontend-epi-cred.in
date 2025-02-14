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

