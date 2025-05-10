"use client";
import React, { useState } from "react";
import Banner from "../../../components/common/Banner";
import { useApplyServicesMutation } from "@/store/api/servicesApi";
import toast from "react-hot-toast";
import Nav from "@/components/common/Nav";
import History from "../common/History";
import FAQ from "@/components/home/FAQ";
import ForexChoose from "./ForexChoose";
import OurServices from '../abroad-loan/OurServices';
import BankLenders from '@/components/ad-page/BankLenders';
import CountryCard from '../abroad-loan/Country';
import Services from "../common/Services";
import Footer from "@/components/common/Footer";
import ServiceBanner from "@/components/common/ServiceBanner";
import { useRouter } from "next/navigation";
import ClaimFormDialog from "@/components/trending-page/ClaimFormDialog";
import DifferentCard from "./DifferenceCard";
import TypesForexCard from "./TypesForexCard";
import AdvantagesForex from "./AdvantagesForex";
import TipsForex from "./TipsForex";
import Documents from "./Documents";
import ApplyForexCard from "./ApplyForexCard";
import BestForexCard from "./BestForexCard";
import Review from "../common/Review";
import FaqPage from "./Faq";
import ReviewForex from "./ReviewForex";

interface FormValues {
  name: string;
  email: string;
  countryCode: string;
  number: string;
}

const page = () => {
  const [applyService, { isLoading }] = useApplyServicesMutation();
   const router = useRouter();
      const [isDialogOpen, setIsDialogOpen] = useState(false);
    
      const handleFormClose = () => {
        setIsDialogOpen(false);
      };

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
            rightImageClassName="xl:w-[600px] xl:h-[400px] lg:w-[500px] w-[370px] lg:h-full h-[300px] hidden md:block"
             absoluteImageClassName="xl:w-[650px] xl:h-[350px] lg:w-[400px] lg:h-[300px] w-[200px] h-[150px] "
            button2Text="Apply Now"
            rightImageSrc="/refer-earn/forex-card.png"
            absoluteImageSrc="/refer-earn/forex.png"
            absoluteImageWidth={700}
            absoluteImageHeight={500}
            onButton1Click={() => router.push('/education-loan-eligibility-checker')}
        onButton2Click={() => setIsDialogOpen(true)}
          />
          <ClaimFormDialog
                  isShow={isDialogOpen}
                  onClose={handleFormClose}
                  prize="forex-card"
                  onClickName="forex-card"
                  leadBySource={
                    typeof window !== 'undefined' ? window.location.href : 'fallback-url'
                  }
                />
          <History
            heading="Why is a"
            highlight=" Student Forex Card?"
            description1="You're probably already acquainted with debit and credit card fees for international transactions. Imagine if you had a debit card that worked just like your debit card when you got to your study-abroad destination. You had the privilege of making transactions internationally with no extra fees. This is what a student Forex card does by facilitating your finances while studying abroad."
            description2="If we put this into simple words, a Forex card is basically a prepaid card loaded with a specific amount in various currencies. These cards are widely accepted at hotels, shops, restaurants, and as well as for cash withdrawals from ATMs abroad. One of the prime advantages of a student Forex card is its excellent security. Students usually have to deal with cash loss or maybe theft during their stay abroad. So if you have a Forex card, there is no reason to worry about it."
          />
          <DifferentCard/>
          <TypesForexCard/>
          <AdvantagesForex/>
          <BestForexCard/>
          <TipsForex/>
          <ApplyForexCard/>
          <ForexChoose />
          <Services
            handleSubmitToggle={(values: FormValues) =>
              handleSubmitToggle(values)
            }
            title="Forex Card!"
            isLoading={isLoading}
          />
          <Documents/>
          <OurServices/>
          <BankLenders/>
          <CountryCard/>
          <ReviewForex/>
          <FaqPage/>

        </div>
        <Footer />
      </Nav>
    </div>
  );
};

export default page;
