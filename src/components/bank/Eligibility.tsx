'use client'
import React, { useState } from 'react';
import Heading from '../home/Heading';
import { EligibilityData } from './constant';
import EligibilityText from './EligibilityText';

interface EligibilityItem {
    title: string;
    description: string;
}

interface EligibilityDataType {
    [category: string]: EligibilityItem[];
}

const typedEligibilityData: EligibilityDataType = EligibilityData;

export default function FAQ() {
    const EligibilityCategories: string[] = Object.keys(typedEligibilityData);
    const [selectEligibilityCategories, setSelectEligibilityCategories] = useState<string>(EligibilityCategories[0]);

    return (
        <div className="mt-20 mb-28">
            <div className="xl:mb-20 lg:mb-20 mb-6 text-center  wow animate__animated animate__fadeInUp">
                <Heading startText={"Eligibility criteria for Union Bank Of India "} endText={""} />
            </div>
            <div className="xl:px-20 lg:px-20 px-2.5 xl:text-xl lg:text-xl text-base flex flex-col xl:flex-row lg:flex-row gap-10 justify-center  wow animate__animated animate__fadeInUp">
                <div className="flex lg:flex-col xl:flex-col lg:justify-normal justify-between md:justify-evenly gap-7 overflow-auto xl:overflow-hidden lg:overflow-hidden xl:max-w-[500px] lg:max-w-[500px] scroll-hide">
                    {EligibilityCategories.map((ele) => (
                        <div
                            key={ele}
                            className={`${selectEligibilityCategories === ele
                                ? 'border-gradient font-bold'
                                : 'border border-secondary-50'
                                } text-[#3A3A3A] w-full px-4 py-1.5 xl:!rounded-lg lg:!rounded-lg !rounded-full xl:py-4 lg:py-4 xl:max-w-[400px] xl:min-w-[350px]   lg:max-w-[400px] lg:min-w-[320px] text-center cursor-pointer xl:h-16 lg:h-16 wow animate__animated animate__fadeInUp`}
                            onClick={() => setSelectEligibilityCategories(ele)}
                        >
                            {ele}
                        </div>
                    ))}
                </div>
                <div className='border border-gradient  w-[730px] ' style={{
                    boxShadow: " 0px 16px 48px 0px #6A0EFF29 inset"
                }}>
                    <EligibilityText data={typedEligibilityData[selectEligibilityCategories]} title={selectEligibilityCategories} />
                </div>
            </div>
        </div>
    );
}

