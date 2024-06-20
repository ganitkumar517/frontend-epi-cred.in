import React from 'react'
import Image from "../../../node_modules/next/image";

// image imports
import entertainmentImage from "../../../public/coast-of-living/Miscellaneous/entertainmentImage.jpg";
import clothingImage from "../../../public/coast-of-living/Miscellaneous/clothingImage.jpg";
import mobInternetImage from "../../../public/coast-of-living/Miscellaneous/mob-internetImage.jpg";
import fitnessImage from "../../../public/coast-of-living/Miscellaneous/fitnessImage.jpg";

export default function MiscellaneousTab() {
    return (
      <div className="font-montserrat">
        <h5 className="text-3xl font-bold mb-12">Miscellaneous</h5>
        <div className="flex flex-col gap-12">
          <div className="flex flex-col gap-6 max-w-[1000px]">
            <p className="font-bold text-xl">
              What would be your regular modes of commute to your University?
            </p>
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 rounded-lg">
                <Image
                  src={entertainmentImage}
                  alt="image-entertainment"
                  className="w-full h-[208px] rounded-md mb-2"
                />
                <p className="font-montserrat text-base font-normal leading-[30px] text-center mb-2">
                  Entertainment
                </p>
                <div className="grid grid-cols-2 gap-2">
                  <div className="border border-gray-400 text-center p-2 rounded-lg">
                    Never
                  </div>
                  <div className="border border-gray-400 text-center p-2 rounded-lg">
                    Rarely
                  </div>
                  <div className="border border-gray-400 text-center p-2 rounded-lg">
                    Sometimes
                  </div>
                  <div className="border border-gray-400 text-center p-2 rounded-lg">
                    Often
                  </div>
                </div>
              </div>
              <div className="p-4 rounded-lg">
                <Image
                  src={clothingImage}
                  alt="image-clothing"
                  className="w-full h-[208px] rounded-md mb-2"
                />
                <p className="font-montserrat text-base font-normal leading-[30px] text-center mb-2">
                  Clothing
                </p>
                <div className="grid grid-cols-2 gap-2">
                  <div className="border border-gray-400 text-center p-2 rounded-lg">
                    Never
                  </div>
                  <div className="border border-gray-400 text-center p-2 rounded-lg">
                    Rarely
                  </div>
                  <div className="border border-gray-400 text-center p-2 rounded-lg">
                    Sometimes
                  </div>
                  <div className="border border-gray-400 text-center p-2 rounded-lg">
                    Often
                  </div>
                </div>
              </div>
              <div className="p-4 rounded-lg">
                <Image
                  src={mobInternetImage}
                  alt="image-mobile-internet"
                  className="w-full h-[208px] rounded-md mb-2"
                />
                <p className="font-montserrat text-base font-normal leading-[30px] text-center mb-2">
                  Mobile plans / Internet
                </p>
                <div className="grid grid-cols-2 gap-2">
                  <div className="border border-gray-400 text-center p-2 rounded-lg">
                    Never
                  </div>
                  <div className="border border-gray-400 text-center p-2 rounded-lg">
                    Rarely
                  </div>
                  <div className="border border-gray-400 text-center p-2 rounded-lg">
                    Sometimes
                  </div>
                  <div className="border border-gray-400 text-center p-2 rounded-lg">
                    Often
                  </div>
                </div>
              </div>
              <div className="p-4 rounded-lg">
                <Image
                  src={fitnessImage}
                  alt="image-fitness"
                  className="w-full h-[208px] rounded-md mb-2"
                />
                <p className="font-montserrat text-base font-normal leading-[30px] text-center mb-2">
                  Fitness
                </p>
                <div className="grid grid-cols-2 gap-2">
                  <div className="border border-gray-400 text-center p-2 rounded-lg">
                    Never
                  </div>
                  <div className="border border-gray-400 text-center p-2 rounded-lg">
                    Rarely
                  </div>
                  <div className="border border-gray-400 text-center p-2 rounded-lg">
                    Sometimes
                  </div>
                  <div className="border border-gray-400 text-center p-2 rounded-lg">
                    Often
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
}
