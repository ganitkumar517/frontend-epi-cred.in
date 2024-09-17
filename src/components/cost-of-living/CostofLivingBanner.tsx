
import React from 'react';
import Banner from '../../app/layout/Banner';

const CostOfLivingBanner = () => {
  return (
    <Banner
      title={<>Cost of Living Abroad <br /> Calculator</>}
      description={<>This is just an sop generator which generates the <br />SOP for the users.</>}
      imageSrc="/coast-of-living/costofliving.svg"
    />
  );
};

export default CostOfLivingBanner;
