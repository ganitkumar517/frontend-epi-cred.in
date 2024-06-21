import React from 'react'
import Image from '../../../node_modules/next/image';

// image imports
import walkingImage from "../../../public/coast-of-living/TransportationTab/walkingImage.svg"
import bycycleImage from "../../../public/coast-of-living/TransportationTab/bycycleImage.svg"
import publicTransportImage from "../../../public/coast-of-living/TransportationTab/publicTransitImage.svg"
import uberTaxiImage from "../../../public/coast-of-living/TransportationTab/uberTaxiImage.svg"

export default function TransportationTab() {
    return (
      <div className="font-montserrat">
        <h5 className="text-3xl font-bold mb-12">Transportation</h5>
        <div className="flex flex-col gap-12">
          <div className="flex flex-col gap-6">
            <p className="font-bold text-xl">
              What would be your regular modes of commute to your University?
            </p>
            <div className="grid grid-cols-2 gap-4 max-w-[1000px]">
              <div className="p-4 rounded-lg">
                <Image
                  src={walkingImage}
                  alt="image-walking"
                  className="w-full h-[208px] rounded-md mb-2"
                />
                <p className="font-montserrat text-base font-normal leading-[30px] text-center mb-2">
                  Walking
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
                  src={bycycleImage}
                  alt="image-cycling"
                  className="w-full h-[208px] rounded-md mb-2"
                />
                <p className="font-montserrat text-base font-normal leading-[30px] text-center mb-2">
                  Bicycling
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
                  src={publicTransportImage}
                  alt="image-public-transit"
                  className="w-full h-[208px] rounded-md mb-2"
                />
                <p className="font-montserrat text-base font-normal leading-[30px] text-center mb-2">
                  Public Transportation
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
                  src={uberTaxiImage}
                  alt="image-uber"
                  className="w-full h-[208px] rounded-md mb-2"
                />
                <p className="font-montserrat text-base font-normal leading-[30px] text-center mb-2">
                  Uber / Taxi services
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
