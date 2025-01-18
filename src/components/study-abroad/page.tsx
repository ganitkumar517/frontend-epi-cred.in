import React from "react";
import StudyAbroad from "./StudyAbroad";
import FAQ from "@/components/home/FAQ";
import Footer from "@/components/common/Footer";
import Nav from "@/components/common/Nav";
import Description from "./Description";

const Page = () => {
  return (
    <div>
      <head>
        <title>Cost of Studying Abroad Calculator | EpiCred</title>
        <meta name="description" content="Calculate the cost of studying abroad with EpiCred's comprehensive calculator. Get insights on tuition, living expenses, and explore education loan options today!" />
        <meta name="keywords" content="study abroad calculator, education loans, international education cost, tuition calculator, study abroad expenses, EpiCred" />
        <meta property="og:title" content="Cost of Studying Abroad Calculator | EpiCred" />
        <meta property="og:description" content="Calculate the cost of studying abroad with EpiCred's comprehensive calculator. Get insights on tuition, living expenses, and explore education loan options today!" />
        <meta property="og:type" content="website" />
        <link rel="canonical" href="https://epicred.in/cost-of-studying-abroad" />
      </head>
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
