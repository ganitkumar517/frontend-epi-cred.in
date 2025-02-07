import React from 'react';
import HowItWorksDesktop from './HowItWorks/HowItWorksDesktop';
import HowItWorksTab from './HowItWorks/HowItWorksTab';
import HowItWorksMobile from './HowItWorks/HowItWorksMobile';

export default function HowItWorks() {
  return (
    <div>
      <div className="block md:hidden xl:hidden lg:hidden">
        <HowItWorksMobile />
      </div>
      <div className="hidden md:block lg:hidden xl:hidden">
        <HowItWorksTab />
      </div>
      <div className="hidden lg:block lg:scale-90 xl:scale-100 xl:block">
        <HowItWorksDesktop />
      </div>
    </div>
  );
}
