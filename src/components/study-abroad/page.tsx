import React from "react";
import StudyAbroad from "./StudyAbroad";
import FAQ from "@/components/home/FAQ";
import Footer from "@/components/common/Footer";
import Nav from "@/components/common/Nav";

export default function page() {
  return (
    <div>
      <Nav>
        <StudyAbroad />
        <FAQ topic="study-abroad" />
        <Footer />
      </Nav>
    </div>
  );
}
