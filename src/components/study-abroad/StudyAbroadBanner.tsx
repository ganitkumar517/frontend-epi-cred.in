
import React from 'react';
import Banner from '../../components/common/Banner';

const StudyAbroadBanner = () => {
  return (
    <Banner
      title={<>Cost of Study Abroad <br /> Calculator</>}
      description={<> Estimate tuition and living expenses for studying abroad.</>}
      imageSrc="/study-abroad/StudyAbroadBanner.svg"
    />
  );
};

export default StudyAbroadBanner;

