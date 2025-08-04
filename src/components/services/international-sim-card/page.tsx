"use client";
import React, { useRef, useState } from "react";
import Banner from "../../../components/common/Banner";
import Nav from "@/components/common/Nav";
import History from "../common/History";
import WhyUsSimCard from "./WhyUsSimCard";
import HowItWorks from "./HowItWorks";
import OurPartners from "./OurPartners";
import Services from "../common/Services";
import FAQ from "@/components/home/FAQ";
import Footer from "@/components/common/Footer";
import { useApplyServicesMutation } from "@/store/api/servicesApi";
import toast from "react-hot-toast";
import ServiceBanner from "@/components/common/ServiceBanner";
import ClaimFormDialog from "@/components/trending-page/ClaimFormDialog";
import EveryInternational from "./EveryInternational";
import GetInternationalSim from "./GetInternationalSim";
import OurServices from "../abroad-loan/OurServices";
import CountryCard from "../abroad-loan/Country";
import FaqPage from "./Faq";
import SimLocal from "./SimLocal";
import SimCardComparison from "./SimCardComparison";
import SimCardServiceForm from "@/components/common/forms/services/SimCardServiceForm";

interface FormValues {
  name: string;
  email: string;
  countryCode: string;
  number: string;
}

const page = () => {
  const [applyService, { isLoading }] = useApplyServicesMutation();

  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const handleFormClose = () => {
    setIsDialogOpen(false);
  };

  const internationalSectionRef = useRef<HTMLDivElement>(null);

  const handleSubmitToggle = (values: FormValues) => {
    applyService({
      ...values,
      service: "international-sim-card",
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
            title="International Sim Card"
            listItems={[
              "Affordable Data Plans",
              "Active Before You Fly",
              "No Hidden Roaming Charges",
              "24x7 Support Available",
            ]}
            button1Text="Check Plans"
            button2Text="Apply Now"
            rightImageSrc="/refer-earn/international-sim.png"
            absoluteImageSrc="/refer-earn/international.png"
            rightImageClassName="xl:w-[600px] xl:h-[400px] lg:w-[500px] w-[370px] lg:h-full h-[300px] hidden md:block"
            absoluteImageClassName="xl:w-[350px] xl:h-[350px] lg:w-[200px] lg:h-[200px] w-[100px] h-[150px] "
            absoluteImageWidth={350}
            absoluteImageHeight={350}
            onButton1Click={() => {
              internationalSectionRef.current?.scrollIntoView({
                behavior: "smooth",
              });
            }}
            onButton2Click={() => null}
          />

          <ClaimFormDialog
            isShow={isDialogOpen}
            onClose={handleFormClose}
            prize="International Sim Card"
            onClickName="International Sim Card"
            leadBySource={
              typeof window !== "undefined"
                ? window.location.href
                : "fallback-url"
            }
          />
          <div ref={internationalSectionRef} className="mt-12">
            <p className="md:text-sm  text-xs font-light lg:px-20 md:px-10 px-4">
              Are you a student planning to move abroad and worried about
              staying connected with everyone? While you are heading to a new
              country the last thing you need is a high roaming bill. That’s
              when you need an International SIM Card. It allows you to manage
              your phone bill while staying in touch with your loved ones.
            </p>
            <p className="md:text-sm  text-xs font-light lg:px-20 md:px-10 px-4 mt-4">
              Keep reading to discover what can enhance your overseas study
              experience and keep you stress-free while you focus on your
              education.
            </p>
            <History
              heading="What Is "
              highlight="An International SIM Card?"
              description1=""
              description2="An International SIM card allows international students abroad to switch between domestic and foreign numbers. This SIM Card lets you use your phone in over 150 countries while you avoid a hefty roaming fee. They typically offer affordable data, call minutes, and text messaging plans making it a perfect tool for students."
            />
          </div>
          <SimCardComparison />
          <SimLocal />
          <EveryInternational />
          <WhyUsSimCard />
          <GetInternationalSim />

          <OurServices />
          <CountryCard />
          {/* <Services
            handleSubmitToggle={(values: FormValues) =>
              handleSubmitToggle(values)
            }
            title="International Sim Card!"
            isLoading={isLoading}
          /> */}
          <div id="form" className="pt-16">
            <SimCardServiceForm onClickName="apply now button" />
          </div>
          <FaqPage />
        </div>
        <Footer />
      </Nav>
    </div>
  );
};

export default page;
