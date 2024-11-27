import React from 'react';
const TopBrandsImage = "https://res.cloudinary.com/dydvnnl6r/image/upload/v1731404814/services/qzg4aznkoyedxeea2vvd.svg";
const GlobalCoverageImage = "https://res.cloudinary.com/dydvnnl6r/image/upload/v1731404886/services/cq3cyms0w3dbd6mevjdc.svg";
const FlexiblePlansImage = "https://res.cloudinary.com/dydvnnl6r/image/upload/v1731404825/services/f4zw3iltdgznsowpbtco.svg";
const SeamlessActivationImage = "https://res.cloudinary.com/dydvnnl6r/image/upload/v1731404814/services/ys4oeggrnllt00bazely.svg";
import WhyUsFeatures from '../common/WhyUsFeatures';

const cardData = [
  {
    id: 'panel1',
    title: 'Top Brands and Quality Service',
    imageSrc: TopBrandsImage,
    description: 'Reliable SIM cards from top brands with extensive coverage, competitive pricing, and excellent support.'
  },
  {
    id: 'panel2',
    title: 'Global Coverage',
    imageSrc: GlobalCoverageImage,
    description: 'Our partners offer coverage in over 100 countries, ensuring you stay connected wherever you go.'
  },
  {
    id: 'panel3',
    title: 'Flexible Plans',
    imageSrc: FlexiblePlansImage,
    description: 'Choose from various data and talk time packages tailored to short trips, business travels, or long-term stays.'
  },
  {
    id: 'panel4',
    title: 'Seamless Activation',
    imageSrc: SeamlessActivationImage,
    description: 'Easy activation process with user-friendly instructions provided by our partners.'
  }
];

const WhyUsSimCard = () => {
  return (
    <div>
      <WhyUsFeatures
        heading="Why "
        highlight="Us?"
        paragraph="Top global SIM cards for seamless, affordable connectivity wherever you go."
        cardData={cardData}
      />
    </div>
  );
};

export default WhyUsSimCard;

