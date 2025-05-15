'use client'
import React, { useRef } from "react";
import Nav from '@/components/common/Nav'
import ServiceBanner from "../common/ServiceBanner"
import Footer from '@/components/common/Footer'
// import Benefits from "./Benefits"
// import WhatNeed from "./WhatNeed"
import StepsOpen from './StepsOpen'
// import WhoChoose from "./WhoChoose"
// import OpenAccount from "./OpenAccount"
import History from '../services/common/History'
import Faq from './Faq'
import SendIcon from '@mui/icons-material/Send';
import TypesTable from './Typestable'

export default function Page() {
    const internationalSectionRef = useRef<HTMLDivElement>(null);
    return (
        <div>
            <Nav>
                <div className="home-page">
                    <ServiceBanner 
                        title="UK Bank Account"
                        listItems={[
                            "Zero Balance Student Accounts",
                            "Explore Banks",
                            "No Monthly Fees",
                            "Apply Now"

                        ]}
                        // subtitle="Get the best education loan to study in the USA with EpiCred"
                        // bankLogo='/banks-logo/incred.svg'
                        // bankLogoAlt="incred-bank"
                        // features={[
                        //     {
                        //         icon: "/banks-logo/percent.svg",
                        //         title: "Interest Rates",
                        //         value: "Starting from 9.03%"
                        //     },
                        //     {
                        //         icon: "/banks-logo/ruppee.svg",
                        //         title: "Service Charge",
                        //         value: "Free of Cost"
                        //     },
                        //     {
                        //         icon: "/banks-logo/margin.svg",
                        //         title: "Margin Money",
                        //         value: "7%"
                        //     }
                        // ]}
                        button1Text="Check Eligibility"
                        button2Text="Apply Now"
                        rightImageSrc="/services/us-bank-account/Group 1000006794.png"
                        absoluteImageSrc="/services/us-bank-account/BG.png"
                    />

                    <div className="px-4 md:px-8 lg:px-16 mt-12">
                    <p className="text-base md:text-lg leading-relaxed mb-12">
                        Studying in the US is such a great choice packed with fresh opportunities. But keeping an eye on your money is super important if you want to enjoy your time there. One of the first things any international student should do is set up a US bank account. It makes everyday spending way easier and also helps you get your education loan, take care of tuition fees, and manage your living costs without a hitch. We understand the hardships the students must endure while settling into a foreign country. Therefore, we assist you entirely in opening a US bank account, even before your arrival, through our unique relationship with partner banks.
                    </p>
                    </div>
                    {/* Main section heading */}
                    <div ref={internationalSectionRef} className="mt-12">
                        <History 
                            heading="Why Indian Student Going To UK For"
                            highlight="Study Need A Local Bank Account"
                            description1="Coming to the UK to study is a big decision, and perhaps one of the most practical things Indian students should do when they arrive (or even prior to this) is to open a UK bank account. If you choose to use your Indian account for transactions in the UK, you will be charged a transaction fee every time you make a payment or withdraw Cash. These rates fluctuate a lot, and this will add fuel to the fire making it hard for you to follow a financial plan. "
                            description2="Here are more benefits of opening a bank account in the UK for students:"
                        />
                        <div className="flex flex-col gap-10  xl:px-24 px-4">
                            {[
                                "Easy going loan disbursal",
                                "Save on forex charges",
                                "Get paid easily",
                                "Local payments will be easier",
                                "Access student benefits",
                                "Build credit history in the UK",
                            ].map((text, index) => (
                                <div key={index} className="flex items-center gap-4">
                                    <SendIcon className="text-[#1F3F77] mt-1" />
                                    <p className="md:text-base lg:text-xl text-sm">{text}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="mt-12">
                        <History 
                            heading="Different Types Of"
                            highlight="Student Bank Accounts In The US"
                            description1="When choosing a bank account in the United Kingdom, Indian students are offered a range of options that are determined by the duration of stay, particular banking needs, and personal preference. "
                        />
                        <TypesTable />

                    </div>

                    <div className="mt-12">
                        <History
                            heading="Top Banks In The"
                            highlight="UK For International Students"
                            description1="Choosing a good bank is very important for Indian students going to the UK. The best bank should have an easy account opening process, low fees, good online services, and features like student discounts or interest-free overdraft. The most popular bank among Indian students is: ICICI Bank UK that you can open with the help of Epicred as well. "
                            description2=""
                        />
                    </div>
                    <div className="mt-12">
                        <History
                            heading="Why Choose"
                            highlight="ICICI Bank UK"
                            description1="For Indian students visiting the UK to pursue further studies, opening the account with ICICI Bank UK can provide various benefits as per their needs "
                            description2=""
                        />
                        <div className="flex flex-col gap-10  xl:px-24 px-4">
                            {[
                                "The account comes with a free VISA debit card that can be used worldwide. You can choose to have the physical card delivered either to your address in India or the UK",
                                "ICICI Bank UK is owned exclusively by ICICI Bank India and has a longstanding history of engaging with Indian clients",
                                "The bank provides fast and convenient money transfer options to and from India, often with competitive exchange rates",
                            ].map((text, index) => (
                                <div key={index} className="flex items-center gap-4">
                                    <SendIcon className="text-[#1F3F77] mt-1" />
                                    <p className="md:text-base lg:text-xl text-sm">{text}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="mt-12">
                        <History
                            heading="Eligibility Criteria To Open A"
                            highlight="UK Bank Account As An Indian Student"
                            description1="Indian students have to meet some eligibility requirements to open a UK bank account. Though these differ from bank to bank, most of them follow a typical checklist of identification, student status, and proof of residence."
                            description2=""
                        />
                        <div className="flex flex-col gap-10  xl:px-24 px-4">
                            {[
                                "You must be at least 18 years old. Some banks may have youth accounts for students aged 16–17, but those are limited in features.",
                                "Utility bill, tenancy agreement, or a letter from your university confirming your UK residence (Note: Some banks allow you to open an account after arrival once you secure local accommodation.)",
                                "A valid offer letter or confirmation of enrolment from a recognized UK institution is required.",
                                "You must hold a Tier 4 (Student) visa or a Student Route visa that proves your legal right to study in the UK."
                            ].map((text, index) => (
                                <div key={index} className="flex items-center gap-4">
                                    <SendIcon className="text-[#1F3F77] mt-1" />
                                    <p className="md:text-base lg:text-xl text-sm">{text}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="mt-12">
                        <History
                            heading="Eligibility for Pre-Arrival Account"
                            highlight="(ICICI Bank UK via Epicred)"
                            description1="We’ve made it easier for you! Through our partnership with ICICI Bank UK, you can start the account-opening process while still in India. Here’s what you’ll need:"
                            description2=""
                        />
                        <div className="flex flex-col gap-10  xl:px-24 px-4">
                            {[
                                "Valid Indian passport",
                                "Passport-size photograph",
                                "Admission offer letter from UK university",
                                "Education loan sanction letter (if applicable)",
                                "PAN card & Indian address proof"
                            ].map((text, index) => (
                                <div key={index} className="flex items-center gap-4">
                                    <SendIcon className="text-[#1F3F77] mt-1" />
                                    <p className="md:text-base lg:text-xl text-sm">{text}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    <StepsOpen />
                    <div className="mt-12">
                        <History
                            heading="Features of ICICI’s"
                            highlight="HomeVantage Current Account"
                            description1="By opening an account with ICICI, you are going to get plenty of benefits. This is what you get:"
                            description2=""
                        />
                        <div className="flex flex-col gap-10  xl:px-24 px-4">
                            {[
                                "You will get a globally accepted visa card.",
                                "You can access the account anytime through the internet. It will be available 24/7",
                                "You will be able to transfer money instantly to India as well",
                                "You will also get attractive interest rate on linked Savings Account"
                            ].map((text, index) => (
                                <div key={index} className="flex items-center gap-4">
                                    <SendIcon className="text-[#1F3F77] mt-1" />
                                    <p className="md:text-base lg:text-xl text-sm">{text}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                    <Faq />

                </div>
                <Footer />
            </Nav>
        </div>
    );
};
