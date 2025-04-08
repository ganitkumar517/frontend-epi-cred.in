"use client";
import React from "react";
import Banner from "../../../components/common/Banner";
import { useApplyServicesMutation } from "@/store/api/servicesApi";
import toast from "react-hot-toast";
import Nav from "@/components/common/Nav";
import History from "../common/History";
import FAQ from "@/components/home/FAQ";
import ForexChoose from "./ForexChoose";
import ForexTable from "./ForexTable";
import Services from "../common/Services";
import Footer from "@/components/common/Footer";
import ServiceBanner from "@/components/common/ServiceBanner";

interface FormValues {
  name: string;
  email: string;
  countryCode: string;
  number: string;
}

const page = () => {
  const [applyService, { isLoading }] = useApplyServicesMutation();

  const handleSubmitToggle = (values: FormValues) => {
    applyService({
      ...values,
      service: "forex-card",
      number: values.countryCode + values.number,
    })
      .unwrap()
      .then((res) => {
        toast.success("credit-card service apply successfully!", {
          style: {
            marginTop: "80px",
          },
        });
      })
      .catch((err) => {
        toast.error(err?.data?.message, {
          style: {
            marginTop: "80px",
          },
        });
      });
  };

  return (
    <div>
      <Nav>
        <div className="home-page">
          <ServiceBanner
            title="FOREX CARD"
            listItems={[
              "Zero Currency Conversion Charges",
              "Safer than Cash During Travel",
              "Easy Online Reload Anytime",
              "Accepted Worldwide for Payments & Withdrawals",
            ]}
            button1Text="Check Eligibility"
            button2Text="Apply Now"
            rightImageSrc="/refer-earn/banner-pic.png"
            absoluteImageSrc="/refer-earn/forex.png"
            absoluteImageWidth={700}
            absoluteImageHeight={500}
          />
          <History
            heading="Compare and Get the Best Forex Card for "
            highlight="Study Abroad"
            description1="Explore, Compare, and Choose the Perfect Forex Card for Your International Studies"
            description2="If you are going to study in another country, you will need money to pay for things like food, books, and transportation. But using your Indian bank card in another country can be expensive because of extra fees. That's where a Forex Card helps! A Forex Card is a special card that lets you use Indian money in other countries. You can add money to it in India, and then use it when you're abroad, without paying high fees."
          />
          <ForexChoose />
          <ForexTable />
          <Services
            handleSubmitToggle={(values: FormValues) =>
              handleSubmitToggle(values)
            }
            title="Forex Card!"
            isLoading={isLoading}
          />
          {/* <FAQ topic="services/forex-card" /> */}
        </div>
        <Footer />
      </Nav>
    </div>
  );
};

export default page;
