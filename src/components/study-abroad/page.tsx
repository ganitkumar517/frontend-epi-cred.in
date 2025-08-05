import React from "react";
import StudyAbroad from "./StudyAbroad";
import FAQ from "@/components/home/FAQ";
import Footer from "@/components/common/Footer";
import Nav from "@/components/common/Nav";
import Description from "./Description";
import TabsCard from "../common/TabsCard";
import OurTools from "../common/OurTools";
import OurServices from "../common/OurServices";
import FaqPage from "./Faq";
import WhyUse from "./WhyUse";
import AbroadCost from "./AbroadCost";
import Breakdown from "./Breakdown";
import HowToApply from "./HowToApply";
import Tips from "./Tips";

const Page = () => {

  const tabItems = [
    { label: 'Why Use a Cost of Studying Abroad Calculator?', content: <WhyUse /> },
    { label: 'Study Abroad Costs for Indian Students by Country ', content: <AbroadCost /> },
    { label: 'Breakdown of Main Study Abroad Expenses', content: <Breakdown /> },
    { label: 'EpiCred Cost of Studying Abroad Calculator', content: <HowToApply /> },
    { label: 'Tips to Manage and Reduce Study Abroad Costs', content: <Tips /> },
  ];
  return (
    <div>
      <Nav>
        <StudyAbroad />
        {/* <Description />
        <FAQ topic="study-abroad" /> */}
        <div className='lg:px-20 md:px-10 px-4 mt-12'>
          <TabsCard tabs={tabItems} />
        </div>

        <OurTools />
        <OurServices />
        <FaqPage />
        <Footer />
      </Nav>
    </div>
  );
};

export default Page;
