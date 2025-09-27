"use client";
import React, { useRef, useState } from "react";
import Nav from "@/components/common/Nav";
import ServiceBanner from "../common/ServiceBanner";
import Footer from "@/components/common/Footer";
import StepsOpen from "./StepsOpen";
import History from "../services/common/History";
import Faq from "./Faq";
import SendIcon from "@mui/icons-material/Send";
import { useRouter } from "next/navigation";
import TypesTable from "./Typestable";
import BankAccountServiceForm from "../common/forms/services/BankAccountServiceForm";
import AuthorName from "../common/AuthorName";

export default function Page() {
    const internationalSectionRef = useRef<HTMLDivElement>(null);
    const router = useRouter();
    const [isDialogOpen, setIsDialogOpen] = useState(false);

    const handleFormClose = () => {
        setIsDialogOpen(false);
    };
    return (
        <div className="flex flex-col min-h-screen">
            <Nav>
                <div className="flex-grow">
                    {/* Hero Banner */}
                    <ServiceBanner
                        title="UK Bank Account"
                        listItems={[
                            "Zero Balance Student Accounts",
                            "Explore Banks",
                            "No Monthly Fees",
                            "Apply Now",
                        ]}
                        button1Text="Check Eligibility"
                        button2Text="Apply Now"
                        rightImageClassName="xl:w-[600px] xl:h-[400px] lg:w-[500px] w-[370px] lg:h-full h-[300px] hidden md:block"
                        absoluteImageClassName="xl:w-[650px] xl:h-[350px] lg:w-[400px] lg:h-[300px] w-[200px] h-[150px] "
                        rightImageSrc="/services/us-bank-account/Group 1000006794.png"
                        absoluteImageSrc="/services/us-bank-account/BG.png"
                        absoluteImageWidth={700}
                        absoluteImageHeight={500}
                        onButton1Click={() =>
                            router.push("/education-loan-eligibility-checker")
                        }
                        onButton2Click={() => null}
                    />

                    <div className="md:px-10 lg:px-20 mt-12 px-4">
                        <p className="md:text-sm text-xs font-light leading-relaxed  text-justify">
                            Studying in the US is such a great choice packed with fresh
                            opportunities. But keeping an eye on your money is super important
                            if you want to enjoy your time there. One of the first things any
                            international student should do is set up a US bank account. It
                            makes everyday spending way easier and also helps you get your
                            education loan, take care of tuition fees, and manage your living
                            costs without a hitch. We understand the hardships the students
                            must endure while settling into a foreign country. Therefore, we
                            assist you entirely in opening a US bank account, even before your
                            arrival, through our unique relationship with partner banks.
                        </p>
                    </div>
                    {/* Main section heading */}
                    <div ref={internationalSectionRef} className="">
                        <History
                            heading="Why Indian Student Going To UK For"
                            highlight="Study Need A Local Bank Account"
                            description1="Coming to the UK to study is a big decision, and perhaps one of the most practical things Indian students should do when they arrive (or even prior to this) is to open a UK bank account. If you choose to use your Indian account for transactions in the UK, you will be charged a transaction fee every time you make a payment or withdraw Cash. These rates fluctuate a lot, and this will add fuel to the fire making it hard for you to follow a financial plan. "
                            description2="Here are more benefits of opening a bank account in the UK for students:"
                        />
                        <div className="flex flex-col gap-6 lg:px-20 md:px-10 px-4 ">
                            {[
                                {
                                    title: "Easy going loan disbursal",
                                    description:
                                        "You can choose to receive your education loan amount directly into a UK-based account.",
                                },
                                {
                                    title: "Save on forex charges",
                                    description:
                                        "You can avoid international transaction and currency conversion fees.",
                                },
                                {
                                    title: "Get paid easily",
                                    description:
                                        "If you have a local bank account in the UK, you will receive salaries from part-time jobs directly in GBP.",
                                },
                                {
                                    title: "Local payments will be easier",
                                    description:
                                        "Pay rent, tuition, and bills using direct debit or online banking.",
                                },
                                {
                                    title: "Access student benefits",
                                    description:
                                        "Many UK banks offer discounts, free overdrafts, and cashback for students",
                                },
                                {
                                    title: "Build credit history in the UK",
                                    description:
                                        "This is a must-have if you plan to stay longer for work or further studies.",
                                },
                            ].map((item, index) => (
                                <div key={index} className="flex flex-col md:gap-6 gap-5">
                                    <div className="flex items-start justify-start gap-4">
                                        <SendIcon className="text-[#1F3F77] mt-0.5 w-5 h-5" />
                                        <div>
                                            <p className="md:text-base text-sm font-bold ">
                                                {item.title}
                                            </p>
                                            <p className="md:text-sm text-xs font-light  mt-1">
                                                {item.description}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="mt-10 lg:px-20 md:px-10 px-4">

                        <h2 className='md:text-xl lg:text-2xl text-base font-bold text-center'>
                            Different Types Of
                            <span className='text-gradient'> Student Bank Accounts In The US</span>
                        </h2>
                        <p className='md:text-sm text-xs mb-6  py-6 font-light'>When choosing a bank account in the United Kingdom, Indian students are offered a range of options that are determined by the duration of stay, particular banking needs, and personal preference.</p>
                        <TypesTable />
                    </div>

                    <div className="">
                        <History
                            heading="Top Banks In The"
                            highlight="UK For International Students"
                            description1="Choosing a good bank is very important for Indian students going to the UK. The best bank should have an easy account opening process, low fees, good online services, and features like student discounts or interest-free overdraft. The most popular bank among Indian students is: ICICI Bank UK that you can open with the help of Epicred as well."
                        />
                    </div>
                    <div className="mt-10 lg:px-20 md:px-10 px-4">

                        <h2 className='md:text-xl lg:text-2xl text-base font-bold text-center'>
                            Why Choose
                            <span className='text-gradient'> ICICI Bank UK</span>
                        </h2>
                        <p className='md:text-sm text-xs   py-6 font-light'>For Indian students visiting the UK to pursue further studies, opening the account with ICICI Bank UK can provide various benefits as per their needs.</p>

                        <div className="flex flex-col md:gap-6  gap-5 ">
                            {[
                                "The account comes with a free VISA debit card that can be used worldwide. You can choose to have the physical card delivered either to your address in India or the UK",
                                "ICICI Bank UK is owned exclusively by ICICI Bank India and has a longstanding history of engaging with Indian clients",
                                "The bank provides fast and convenient money transfer options to and from India, often with competitive exchange rates",
                            ].map((text, index) => (
                                <div key={index} className="flex items-start justify-start gap-4">
                                    <SendIcon className="text-[#1F3F77] mt-0.5 w-5 h-5 " />
                                    <p className="md:text-sm text-xs font-light ">
                                        {text}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="mt-10 lg:px-20 md:px-10 px-4">

                        <h2 className='md:text-xl lg:text-2xl text-base font-bold text-center'>
                            Eligibility Criteria To Open A
                            <span className='text-gradient'> UK Bank Account as an Indian Student</span>
                        </h2>
                        <p className='md:text-sm text-xs   py-6 font-light'>Indian students have to meet some eligibility requirements to open a UK bank account. Though these differ from bank to bank, most of them follow a typical checklist of identification, student status, and proof of residence.</p>

                        <div className="flex flex-col md:gap-6 gap-5 ">
                            {[
                                "You must be at least 18 years old. Some banks may have youth accounts for students aged 16–17, but those are limited in features.",
                                "Utility bill, tenancy agreement, or a letter from your university confirming your UK residence (Note: Some banks allow you to open an account after arrival once you secure local accommodation.)",
                                "A valid offer letter or confirmation of enrolment from a recognized UK institution is required.",
                                "You must hold a Tier 4 (Student) visa or a Student Route visa that proves your legal right to study in the UK.",
                            ].map((text, index) => (
                                <div key={index} className="flex items-start justify-start gap-4">
                                    <SendIcon className="text-[#1F3F77] mt-0.5 w-5 h-5 " />
                                    <p className="md:text-sm text-xs font-light text-[#3A3A3A]">
                                        {text}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="mt-10 lg:px-20 md:px-10 px-4">

                        <h2 className='md:text-xl lg:text-2xl text-base font-bold text-center'>
                            Eligibility for Pre-Arrival Account
                            <span className='text-gradient'>(ICICI Bank UK via Epicred)</span>
                        </h2>
                        <p className='md:text-sm text-xs   py-6 font-light'>We’ve made it easier for you! Through our partnership with ICICI Bank UK, you can start the account-opening process while still in India. Here’s what you’ll need:</p>

                        <div className="grid grid-cols-2 md:gap-6 gap-5 ">
                            {[
                                "Valid Indian passport",
                                "Passport-size photograph",
                                "Admission offer letter from UK university",
                                "Education loan sanction letter (if applicable)",
                                "PAN card & Indian address proof",
                            ].map((text, index) => (
                                <div key={index} className="flex items-start justify-start gap-4">
                                    <SendIcon className="text-[#1F3F77] mt-0.5 w-5 h-5 " />
                                    <p className="md:text-sm text-xs font-light ">
                                        {text}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>

                    <StepsOpen />
                    <div className="mt-10 lg:px-20 md:px-10 px-4">

                        <h2 className='md:text-xl lg:text-2xl text-base font-bold text-center'>
                            Features of ICICI’s
                            <span className='text-gradient'> Home Vantage Current Account</span>
                        </h2>
                        <p className='md:text-sm text-xs   py-6 font-light'>By opening an account with ICICI, you are going to get plenty of benefits. This is what you get:</p>

                        <div className="flex flex-col md:gap-6 gap-5 ">
                            {[
                                "You will get a globally accepted visa card.",
                                "You can access the account anytime through the internet. It will be available 24/7",
                                "You will be able to transfer money instantly to India as well",
                                "You will also get attractive interest rate on linked Savings Account",
                            ].map((text, index) => (
                                <div key={index} className="flex items-start justify-start gap-4">
                                    <SendIcon className="text-[#1F3F77] mt-0.5 w-5 h-5" />
                                    <p className="md:text-sm text-xs font-light ">
                                        {text}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* <div className="mt-16  text-center px-4 lg:px-20 md:px-10">
                        <h3 className="md:text-base  text-xs font-normal ">
                            Talk to Our Experts Today and get your account setup in just a few
                            days
                        </h3>
                    </div>
                    <div className="flex flex-col justify-center items-center  px-4 md:px-8">
                        <button
                            className="shin bg-custom-effect p-3 px-6 sm:px-9 rounded-10 mt-6 sm:mt-8 md:mt-12 text-white font-bold   hover:scale-105 transition-custom"
                            onClick={() => (window.location.href = "")}
                        >
                            Talk To Our Expert
                        </button>
                    </div> */}
                    <div id="form" className='pt-16'>
                        <BankAccountServiceForm onClickName="apply now button" />
                    </div>
                    <Faq />
                    <AuthorName authorId='Abhishek-Rawat-1' />
                </div>
                <Footer />
            </Nav>
        </div>
    );
}
