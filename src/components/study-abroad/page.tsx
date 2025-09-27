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
import AuthorName from "../common/AuthorName";

const Page = () => {

  const tabItems = [
    { label: 'Why Use Calculator?', content: <WhyUse /> },
    { label: 'Cost of Study Abroad by Country', content: <AbroadCost /> },
    { label: 'Expense Breakdown', content: <Breakdown /> },
    { label: 'EpiCred Calculator', content: <HowToApply /> },
    { label: 'Cost-Saving Tips', content: <Tips /> },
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
        <AuthorName authorId='Abhishek-Rawat-1' />
        <Footer />
      </Nav>
    </div>
  );
};

export default Page;
