import React from 'react'
import WhyUs from '../common/WhyUs';
import Expert from '../../../../public/services/expert.svg'
import GIC from '../../../../public/services/gic.svg'
import Simplified from '../../../../public/services/simplified.svg'
import Process from '../../../../public/services/process.svg'
import Trusted from '../../../../public/services/Trusted-partner.svg'
import Seamless from '../../../../public/services/seamless-coordination.svg'
import Affordable from '../../../../public/services/affordable-options.svg'
import Indian from '../../../../public/services/indian-focused.svg'



const BenefitsGIC = () => {
  const processData = [
    {
      title: 'Interest Payment Options',
      imageSrc: Expert,
      description: 'You can choose to receive interest payments monthly, quarterly, or annually, or at the end of the term.'
    },
    {
      title: 'Visa Application Requirement',
      imageSrc: Indian,
      description: 'For students going to Canada, a GIC is often a mandatory requirement for obtaining a study visa. It acts as proof of financial security.'
    },
    {
      title: 'Guaranteed Returns',
      imageSrc: Seamless,
      description: "GICs offer fixed, predictable returns, so you'll know exactly how much you'll earn by the end of the term."
    },
    {
      title: 'Flexible Terms',
      imageSrc: Simplified,
      description: 'GICs come with different term lengths (ranging from 1 month to 5 years), allowing you to choose one based on your needs.'
    },
    {
      title: 'Support for Part-Time Work',
      imageSrc: Process,
      description: 'While students may work part-time during their studies, having a GIC ensures that you have enough funds to cover expenses even if part-time earnings are insufficient.'
    },
    {
      title: 'Accessible Funds',
      imageSrc: Affordable,
      description: 'Some GICs allow partial withdrawals, giving you access to your funds if needed, although penalties may apply for early withdrawal.'
    },
    {
      title: 'No Market Risk',
      imageSrc: Trusted,
      description: 'Unlike stocks or mutual funds, GICs are not affected by market fluctuations, making them a stable investment option.'
    },
    {
      title: 'Safe Investment',
      imageSrc: Trusted,
      description: 'GICs are low-risk investments, as they are backed by the Canadian government or financial institutions. Your principal amount is guaranteed.'
    }
  ];
  return (
    <div>
      <WhyUs
        heading="Benefits of"
        highlight="GIC"
         description1=""
        processData={processData} />
    </div>
  )
}

export default BenefitsGIC
