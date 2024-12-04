
import React from 'react';
import Banner from '../../components/common/Banner';

const CostOfLivingBanner = () => {
  return (
    <Banner
      title={<>Cost of Living Abroad <br /> Calculator</>}
      description={<>Calculate the cost of living in different countries.</>}
      imageSrc="https://res.cloudinary.com/dydvnnl6r/image/upload/w_320,h_320/coast-of-living/ec37hujtzs7th2pdmwyj.svg"
    />
  );
};

export default CostOfLivingBanner;
