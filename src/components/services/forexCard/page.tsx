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
import { WithContext, FAQPage } from 'schema-dts';
import ForexCardServiceForm from "@/components/common/forms/services/ForexCardServiceForm";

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


  const faqSchema: WithContext<FAQPage> = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "Why is a Student Forex Card?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "You're probably already acquainted with debit and credit card fees for international transactions. Imagine if you had a debit card that worked just like your debit card when you got to your study-abroad destination. You had the privilege of making transactions internationally with no extra fees. This is what a student Forex card does by facilitating your finances while studying abroad. If we put this into simple words, a Forex card is basically a prepaid card loaded with a specific amount in various currencies. These cards are widely accepted at hotels, shops, restaurants, and as well as for cash withdrawals from ATMs abroad. One of the prime advantages of a student Forex card is its excellent security. Students usually have to deal with cash loss or maybe theft during their stay abroad. So if you have a Forex card, there is no reason to worry about it."
        }
      },
      {
        "@type": "Question",
        "name": "How to Apply For Forex Card?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "1. Choose Right Forex Card Compare different Forex Card based on Features, Fees, exchanges rates and security. Decide whether you need a single-currency or multi-currency card. 2. Check Eligibility Most banks have basic eligibility criteria like: You should be an Indian resident You must have a valid passport You must be travelling abroad for education, tourism, or business 3. Required Documents You will need a list of specific documents to apply for a Forex Card. 4. Apply For The Forex Card You can apply in two ways: Online Application or Offline(Bank Branch) 5. Load Money Into the Card Once your card is issued, you need to load Foreign currency into it. You can do this online via internet banking, UPI, NEFT, RTGS or by visiting the bank. 6. Activate & Set PIN Once you receive the card, you must activate it by following the instructions provided. Set a secure PIN through net banking, mobile banking, or an ATM."
        }
      },
      {
        "@type": "Question",
        "name": "Why Should You Choose EpiCred For Your Forex Card",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Purchasing a Forex card might seem simple; however, it is a complex process with a lot of time-consuming efforts. Shortlisting different banks, being cautious of extra charges, getting the best exchange rate, and going through lengthy documentation are required. On top of that, choosing a wrong card can lead to extra charges, limited usage, and possible security risk while traveling abroad for study. Compare & Choose the Best Card First and foremost, we will help you compare Forex cards from trusted banks and find the one that fits your needs. Reliable Partners We work with Niyo, WSFX, HDFC, and ICICI, and this simply means that you are going to get the best options with top benefits. Convenience Once you choose a card, we handle everything to get it delivered to your home. Expert Support We will be guiding you at every step, making sure it is a smooth and stress-free process."
        }
      },
      {
        "@type": "Question",
        "name": "How To Use Forex Card?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "The answer is simple. See, a Forex card functions just like credit card. It is just that it has got some extra features like you can use it for foreign currency. What more? You can withdraw money from ATMs as well. So, whenever you need cash just use it. But here is a thing: do not overuse it. Watch your expenses because if you overspend and fail to repay the money withing the time given by the bank, that will drastically impact your CIBIL score. Remember, Forex Card is for your help not to upgrade your lifestyle."
        }
      },
      {
        "@type": "Question",
        "name": "How to get a Forex card for studying abroad?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "So Many banks in India offer Forex Cards. You can apply online through the bank's website or offline by visiting a branch. Provide the necessary documents, and you’ll receive the card within 7 days."
        }
      },
      {
        "@type": "Question",
        "name": "Which Forex card is best for students?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Which Forex card is best depends on an individual’s needs. For some, a card with single currency support can be best, but for others, the multicurrency option would be a feasible choice. So, this depends on what you expect from the card."
        }
      },
      {
        "@type": "Question",
        "name": "Is a Forex card useful for students?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes, definitely. A Forex card is like a boon for students who are going to study abroad. It gives many benefits like more security, removes currency rate fluctuations challenge, and many more."
        }
      },
      {
        "@type": "Question",
        "name": "How do I check the balance on my Forex card?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "You can verify your Forex card balance online by visiting the net banking website or mobile application of the bank or by contacting customer care."
        }
      },
      {
        "@type": "Question",
        "name": "Can I withdraw money from my Forex card?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes, you can withdraw money from your Forex card at international ATMs. Just make sure the ATM takes your card's network (Visa, MasterCard, etc.). There could be withdrawal charges, like from the ATM and also from your card issuer. Be aware of daily withdrawal limits and currency conversion charges. Always use safe ATMs for security."
        }
      },
      {
        "@type": "Question",
        "name": "Are there any charges for using a Forex card at POS terminals abroad?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes, you will need to pay charges to spend on a Forex card at POS machines overseas. There will be a transaction charge in some cases, which will range from 1% to 3% of the value you spend, depending on who gives you the card. There will be a currency conversion charge also on some Forex cards if you spend in a foreign currency. Always check your card’s terms and conditions for specific fees."
        }
      },
      {
        "@type": "Question",
        "name": "What to do if I lose my Forex card?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "If your Forex card is lost, the first step is to immediately call the card issuer and report it to block the card and avoid any misuse. Most of the top Forex cards for Indian students provide customer care 24/7 for this."
        }
      },
      {
        "@type": "Question",
        "name": "How long is the Forex card for Indian students valid?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "The validity of the best Forex card for Indian students tends to be between 3 and 5 years, depending on the issuing company. The expiry date will be printed on your card, and you can make many trips within the period. If your card has funds in it and is about to expire, you can typically transfer the balance to a new card or get a refund so that you have access to your money without any interruption."
        }
      },
    ]
  }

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
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify(faqSchema),
            }}
          />
          <ServiceBanner
            title="Forex Card"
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
          <DifferentCard />
          <TypesForexCard />
          <AdvantagesForex />
          <BestForexCard />
          <TipsForex />
          <ApplyForexCard />
          <ForexChoose />
          {/* <Services
            handleSubmitToggle={(values: FormValues) =>
              handleSubmitToggle(values)
            }
            title="Forex Card!"
            isLoading={isLoading}
          /> */}
          <Documents />
          <OurServices />
          <BankLenders />
          <CountryCard />
          <div className="mt-16">
            <ForexCardServiceForm onClickName="apply now button " />
          </div>
          <FaqPage />

        </div>
        <Footer />
      </Nav>
    </div>
  );
};

export default page;
