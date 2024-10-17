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

export default function Eligibility({ data }: { data: any }) {
    const EligibilityCategories: string[] = Object.keys(typedEligibilityData);
    const [selectEligibilityCategories, setSelectEligibilityCategories] = useState<string>(EligibilityCategories[0]);

    return (
        <div className="mt-10 mb-16 lg:mt-20 lg:mb-28">
            <div className="mb-6 text-center wow animate__animated animate__fadeInUp">
                <Heading startText={"Eligibility criteria for "} endText={data?.name} />
            </div>
            <div className="px-4 xl:px-20 lg:px-20 flex flex-col xl:flex-row gap-10 justify-center wow animate__animated animate__fadeInUp">
                {/* Category List */}
                <div className="flex flex-row xl:flex-col justify-between gap-5 overflow-auto xl:overflow-hidden  xl:max-w-[500px] scroll-hide">
                    {EligibilityCategories.map((ele) => (
                        <div
                            key={ele}
                            className={`${selectEligibilityCategories === ele
                                ? 'border-gradient font-bold'
                                : 'border border-secondary-50'
                                } text-[#3A3A3A] w-full min-w-[350px] px-4 py-2 !rounded-full !xl:rounded-lg xl:py-4 lg:py-4 xl:max-w-[400px] xl:min-w-[350px] text-center cursor-pointer wow animate__animated animate__fadeInUp`}
                            onClick={() => setSelectEligibilityCategories(ele)}
                        >
                            {ele}
                        </div>
                    ))}
                </div>

                {/* Content */}
                <div className="w-full max-h-[370px] xl:w-[730px] border border-gradient p-4 rounded-lg" style={{ boxShadow: "0px 16px 48px 0px #6A0EFF29 inset" }}>
                    <EligibilityText data={typedEligibilityData[selectEligibilityCategories]} title={selectEligibilityCategories} />
                </div>
            </div>
        </div>
    );
}
