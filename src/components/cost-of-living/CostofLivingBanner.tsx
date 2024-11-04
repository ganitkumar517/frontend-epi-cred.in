
import React from 'react';
import Banner from '../../components/common/Banner';

const CostOfLivingBanner = () => {
  return (
    <Banner
      title={<>Cost of Living Abroad <br /> Calculator</>}
      description={<>Calculate the cost of living in different countries.</>}
      imageSrc="/coast-of-living/costofliving.svg"
    />
  );
};

export default CostOfLivingBanner;
