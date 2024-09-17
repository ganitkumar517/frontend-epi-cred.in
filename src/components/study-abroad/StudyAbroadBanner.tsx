
import React from 'react';
import Banner from '../../app/layout/Banner';

const StudyAbroadBanner = () => {
  return (
    <Banner
      title={<>Cost of Study Abroad <br /> Calculator</>}
      description={<>This is just an sop generator which generates the <br />SOP for the users.</>}
      imageSrc="/study-abroad/StudyAbroadBanner.svg"
    />
  );
};

export default StudyAbroadBanner;

