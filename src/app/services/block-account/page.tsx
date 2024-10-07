import React from 'react'
import Banner from '../../../components/common/Banner';
import Nav from '@/components/common/Nav';
import Footer from '@/components/common/Footer';
import History from '@/components/services/common/History';
import StepGic from '@/components/services/gic/StepGic';
import GicWorking from '@/components/services/gic/GicWorking';
import FAQ from '@/components/home/FAQ';
import WhyUsBlocked from '@/components/services/blocked-account/WhyUsBlocked';
import StepBlocked from '@/components/services/blocked-account/StepBlocked';

const page = () => {
  return (
    <div>
      <Nav>
      <div className='home-page'>
          <Banner title={<>Block Account (Germany)</>}
            description={<>Get your German account Fast, Easy, Hassle-Free</>}
            imageSrc="/services/block-account.svg"
          />
          <History 
                heading="What is "
                highlight="blocked account?"
                description1="A blocked account is a type of bank account that is restricted in terms of how the funds can be used. It's often required by foreign governments, like Germany and Belgium, for students who wish to obtain a visa to study in their country. EpiCred is your trusted partner for securing a blocked account in Germany. We simplify the process, providing expert guidance and support to Indian students. Partnered with Coracle, a leading provider of blocked account services, we offer comprehensive solutions for your German study visa. Let us handle the complexities, so you can focus on your academic goals."
                description2=" "
            />
            <History 
                heading="Why is a"
                highlight="blocked account required??"
                description1="The primary purpose of a blocked account is to demonstrate to the foreign government that you have sufficient financial resources to support yourself during your studies. It helps to prevent students from becoming a financial burden on the host country."
                description2=" "
            />
          <WhyUsBlocked/>
         <StepBlocked/>
          <FAQ/>
          </div>
          <Footer/>
      </Nav>
    </div>
  )
}

export default page
