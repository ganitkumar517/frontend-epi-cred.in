import React from 'react';
const TopBrandsImage = "https://res.cloudinary.com/dydvnnl6r/image/upload/v1731404814/services/qzg4aznkoyedxeea2vvd.svg";
const GlobalCoverageImage = "https://res.cloudinary.com/dydvnnl6r/image/upload/v1731404886/services/cq3cyms0w3dbd6mevjdc.svg";
const FlexiblePlansImage = "https://res.cloudinary.com/dydvnnl6r/image/upload/v1731404825/services/f4zw3iltdgznsowpbtco.svg";
const SeamlessActivationImage = "https://res.cloudinary.com/dydvnnl6r/image/upload/v1731404814/services/ys4oeggrnllt00bazely.svg";
import Seamless from './../../../../public/services/seamless.png'
import WhyUsFeatures from '../common/WhyUsFeatures';

const cardData = [
  {
    id: 'panel1',
    title: 'Top Brands',
    imageSrc: TopBrandsImage,
    description: 'EpiCred partners with top global international SIM providers. Students can access extensive coverage, competitive pricing, and around-the-clock support from our dedicated team.'
  },
  {
    id: 'panel2',
    title: 'Global Coverage',
    imageSrc: GlobalCoverageImage,
    description: 'Our extensive coverage allows you a seamless digital experience in over 100 countries. Move anywhere your dreams take you EpiCred is there for you.'
  },
  {
    id: 'panel3',
    title: 'Flexible Plans',
    imageSrc: FlexiblePlansImage,
    description: 'Our wide range of affordable plans benefits everyone. Choose from various packages tailored to your unique traveling needs.'
  },
  {
    id: 'panel4',
    title: 'Seamless Activation',
    imageSrc: Seamless,
    description: 'With the help of our user-friendly setup videos, you only need a few minutes to activate your International SIM cards.'
  },
  {
    id: 'panel4',
    title: '24/7 Support',
    imageSrc: SeamlessActivationImage,
    description: 'Worried about facing issues once you move abroad? Our team is there to assist you with any questions or problems. You can reach us anytime.'
  }
];

const WhyUsSimCard = () => {
  return (
    <div>
      <WhyUsFeatures
        heading="How Epicred Make  "
        highlight="International SIM Cards A Seamless Experience?"
        paragraph=""
        cardData={cardData}
      />
      <p className='font-light md:text-sm text-xs lg:px-20 md:px-10 px-4 py-6'>You can get your International SIM Card today with EpiCred in just a few simple steps: </p>
    </div>
  );
};

export default WhyUsSimCard;

