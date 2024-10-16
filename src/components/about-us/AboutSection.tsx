import React from "react";
import Heading from "./Heading";
import Image from "next/image";
import HighLighterRambo from '../../../public/about/vector/about-us-rainbow.svg'
export default function AboutSection() {
    return (
        <section className="lg:px-28 py-20 px-4 md:px-10">
            <div>
                <div className="mb-10">
                    <Heading startText={"About"} endText={"Us"} HighLighterComponent={<Image src={HighLighterRambo} className="absolute -right-20 -top-7" alt="highlighter" />} />
                </div>
                <p className="text-[20px] font-sarabun text-justify ">
                    We aim to make student loans quick and hassle free for Indians many
                    students especially in tier 2 and tier 3 cities are unaware of the
                    fact that they can get an education loan without collateral and they
                    need not visit any bank for that, We at <span className="text-gradient font-semibold">Epicred</span>  not only make the
                    entire process easy but also negotiate the best deal for students from
                    the lender without charging them anything , We want to make sure that
                    no student should give up hope on getting quality education due to
                    financial limitation.
                </p>
            </div>
        </section>
    );
};

