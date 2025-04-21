'use client'
import React, { useState } from 'react'
import Nav from '@/components/common/Nav';
import History from '../common/History';
import WhyUsGic from './WhyUsGic';
import StepGic from './StepGic';
import GicWorking from './GicWorking';
import FAQ from '@/components/home/FAQ';
import Footer from '@/components/common/Footer';
import { useApplyServicesMutation } from '@/store/api/servicesApi';
import toast from 'react-hot-toast';
import Services from '../common/Services';
import ServiceBanner from '@/components/common/ServiceBanner';
import ClaimFormDialog from '@/components/trending-page/ClaimFormDialog';
import { useRouter } from 'next/navigation';
import AccountRequired from './AccountRequired';
import BenefitsGIC from './BenefitsGic';
import TypesGic from './TypesGic';
import DocumentsGic from './DocumentsGic';
import TopBanks from './TopBanks';
import ChooseGic from './ChooseGic';
import OurServices from '../abroad-loan/OurServices';
import BankLenders from '@/components/ad-page/BankLenders';
import CountryCard from '../abroad-loan/Country';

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
        applyService({ ...values, service: 'Gic', number: values.countryCode + values.number })
            .unwrap()
            .then(res => {

                toast.success('credit-card service apply successfully!', {
                    style: {
                        marginTop: '80px'
                    }
                }
                )
            })
            .catch(err => {
                toast.error(err?.data?.message, {
                    style: {
                        marginTop: '80px'
                    }
                })
            })
    }
    return (
        <div>
            <Nav>
                <div className='home-page'>
                     <ServiceBanner
                                                                title="GIC ACCOUNT"
                                                                listItems={[
                                                                  "Fast & Hassle-Free Process",
                                                                  "Competitive Interest Rates",
                                                                  "Guaranteed Investment Certificate for Visa",
                                                                  "Approved by IRCC Canada",
                                                                ]}
                                                                button1Text="Check Eligibility"
                                                                rightImageClassName="xl:w-[600px] xl:h-[400px] lg:w-[500px] w-[370px] lg:h-full h-[300px] hidden md:block"
                                                                 absoluteImageClassName="xl:w-[400px] xl:h-[350px] lg:w-[300px] lg:h-[200px] w-[200px] h-[150px] "
                                                                button2Text="Apply Now"
                                                                rightImageSrc="/refer-earn/gic-account.png"
                                                                absoluteImageSrc="/refer-earn/gic.png"
                                                                absoluteImageWidth = {400}
                                                                absoluteImageHeight = {400}
                                                                onButton1Click={() => router.push('/education-loan-eligibility-checker')}
                                                                onButton2Click={() => setIsDialogOpen(true)}
                                                            />
                                                        
                                                        <ClaimFormDialog
                                                                isShow={isDialogOpen}
                                                                onClose={handleFormClose}
                                                                prize="GIC Account"
                                                                onClickName="GIC Account"
                                                                leadBySource={
                                                                  typeof window !== 'undefined' ? window.location.href : 'fallback-url'
                                                                }
                                                              />
                    <History
                        heading="What is "
                        highlight="GIC?"
                        description1="Your Path to Financial Security in Canada"  
                        description2="A GIC (Guaranteed Investment Certificate) is a financial instrument required by Canadian immigration authorities to prove sufficient funds for your studies. We help Indian students secure their GICs quickly and easily. Get expert advice, fast processing, and comprehensive support throughout the application process.Apply now and start your Canadian adventure."
                    />
                    <AccountRequired/>
                    <BenefitsGIC/>
                    <WhyUsGic />
                    <TypesGic/>
                    <StepGic />
                    <GicWorking />
                    <DocumentsGic/>
                    <TopBanks/>
                    <ChooseGic/>
                    <OurServices/>
                    <BankLenders/>
                    <CountryCard/>
                    <Services handleSubmitToggle={(values: FormValues) => handleSubmitToggle(values)} title="GIC (Canada)!" isLoading={isLoading} />
                    <FAQ topic='services/gic' />
                </div>
                <Footer />
            </Nav>
        </div>
    )
}

export default page
