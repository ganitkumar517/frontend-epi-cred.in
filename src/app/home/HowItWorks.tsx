import React from 'react';
import HowItWorksDesktop from './HowItWorks/HowItWorksDesktop';
import HowItWorksTab from './HowItWorks/HowItWorksTab';

export default function HowItWorks() {
    return (
        <div>
            <div className="block md:hidden">
                <HowItWorksTab />
            </div>
            <div className="hidden md:block lg:hidden">
                <HowItWorksTab />
            </div>
            <div className="hidden lg:block">
                <HowItWorksDesktop />
            </div>
        </div>
    );
}
