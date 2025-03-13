import React from "react";
import StudyAbroad from "./StudyAbroad";
import FAQ from "@/components/home/FAQ";
import Footer from "@/components/common/Footer";
import Nav from "@/components/common/Nav";
import Description from "./Description";

const Page = () => {
  return (
    <div>
      <Nav>
        <StudyAbroad />
        <Description />
        <FAQ topic="study-abroad" />
        <Footer />
      </Nav>
    </div>
  );
};

export default Page;
