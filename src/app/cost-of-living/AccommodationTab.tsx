import React from "react";
import LocationIcon from "@mui/icons-material/FmdGood";
import DistanceIcon from "../../../public/coast-of-living/distance-Icon.svg";
import ShoePrint from "../../../public/coast-of-living/shoe-print.svg";
import Image from "next/image";
import OnCampusImage from "../../../public/coast-of-living/accommodation/on-campus.svg";
import sharedApartmentImage from "../../../public/coast-of-living/accommodation/shared-apartment.svg";
import privateApartmentImage from "../../../public/coast-of-living/accommodation/private-apartment.svg";
import othersImage from "../../../public/coast-of-living/accommodation/others.svg";
import OnCampusIcon from "../../../public/coast-of-living/on-campus-Icon.svg";
import SharedApartmentIcon from "../../../public/coast-of-living/shared-apartment-Icon.svg";
import PrivateApartmentIcon from "../../../public/coast-of-living/private-apartment-icon.svg";
import OtherApartmentIcon from "../../../public/coast-of-living/other-icon.svg";

export default function AccommodationTab() {
  return (
    <div className="font-montserrat">
      <h5 className="text-3xl font-bold mb-12">Accommodation</h5>
      <div className="flex flex-col gap-12">
        <div className="flex flex-col gap-6">
          <p className="font-bold text-xl">Accommodation Type</p>
          <div className="flex flex-nowrap gap-10 overflow-x-auto ">
            <div className="border border-secondary-50 rounded-10 p-2 w-44 text-center flex justify-between flex-col shrink-0 relative">
              <Image
                src={OnCampusImage}
                alt="onCampus"
                className="rounded-10 h-[160px] w-[202px]"
              />
              <span className="font-bold flex gap-2 items-center text-[13px]">
                <Image src={OnCampusIcon} alt="onCampusIcon" /> On-Campus
              </span>
              <div className="text-[10px] mb-16 text-start">
                <li className="my-2">
                  University-managed housing, convenient location.
                </li>
                <li className="my-2">
                  More security, more interaction with the students.
                </li>
              </div>
              <div className="bg-primary-50 absolute bottom-0 left-0 right-0 text-[10px] p-2">
                <span>
                  Around <span className="font-bold">$500-$1000+</span> /month
                </span>
              </div>
            </div>
            <div className="border border-secondary-50 rounded-10 p-2 w-44 text-center flex justify-between flex-col shrink-0 relative">
              <Image
                src={sharedApartmentImage}
                alt="shared-apartments-image"
                className="rounded-10 h-[160px] w-[202px]"
              />
              <span className="font-bold flex gap-2 items-center text-[13px]">
                <Image src={SharedApartmentIcon} alt="shared apartments icon" />{" "}
                Shared Apartments
              </span>
              <div className="text-[10px] mb-16 text-start">
                <li className="my-2">
                  Sharing a house or apartment with non-relatives.
                </li>
                <div className="grid grid-cols-2 gap-2">
                  <div className="text-[8px] flex justify-evenly align-middle">
                    <input type="radio" name="roommates" value="1" /> 1 Roommate
                  </div>
                  <div className="text-[8px] flex justify-evenly align-middle">
                    <input type="radio" name="roommates" value="2" /> 2 Roommate
                  </div>
                  <div className="text-[8px] flex justify-evenly align-middle">
                    <input type="radio" name="roommates" value="3" /> 3 Roommate
                  </div>
                  <div className="text-[8px] flex justify-evenly align-middle">
                    <input type="radio" name="roommates" value="4" /> 4
                    Roommate
                  </div>
                </div>
              </div>
              <div className="bg-primary-50 absolute bottom-0 left-0 right-0 text-[10px] p-2">
                <span>
                  Around <span className="font-bold">$400-$800+</span> /month
                </span>
              </div>
            </div>
            <div className="border border-secondary-50 rounded-10 p-2 w-44 text-center flex justify-between flex-col shrink-0 relative">
              <Image
                src={privateApartmentImage}
                alt="private-apartment"
                className="rounded-10 h-[160px] w-[202px]"
              />
              <span className="font-bold flex gap-2 items-center text-[13px]">
                <Image src={PrivateApartmentIcon} alt="pvt-apartment-icon" />{" "}
                Private Apartments
              </span>
              <div className="text-[10px] mb-16 text-start">
                <li className="my-3">
                  USelf-contained units with separate sleeping, living, and
                  cooking areas.
                </li>
                <div className="grid grid-cols-2 gap-2">
                  <div className="text-[8px] flex justify-evenly align-middle">
                    <input type="radio" name="apartmentType" value="studio" />{" "}
                    Studio
                  </div>
                  <div className="text-[8px] flex justify-evenly align-middle">
                    <input type="radio" name="apartmentType" value="1-bhk" /> 1
                    BHK
                  </div>
                  <div className="text-[8px] flex justify-evenly align-middle">
                    <input type="radio" name="apartmentType" value="2-bhk" /> 2
                    BHK
                  </div>
                  <div className="text-[8px] flex justify-evenly align-middle">
                    <input type="radio" name="apartmentType" value="3+bhk" /> 3
                    BHK
                  </div>
                </div>
              </div>
              <div className="bg-primary-50 absolute bottom-0 left-0 right-0 text-[10px] p-2">
                <span>
                  Around <span className="font-bold">$600-$3000+</span> /month
                </span>
              </div>
            </div>
            <div className="border border-secondary-50 rounded-10 p-2 w-44 text-center flex justify-between flex-col shrink-0 relative">
              <Image
                src={othersImage}
                alt="others"
                className="rounded-10 h-[160px] w-[202px]"
              />
              <span className="font-bold flex gap-2 items-center text-[13px]">
                <Image src={OtherApartmentIcon} alt="Other-apartment-icon" />
                Others
              </span>
              <div className="text-[10px] mb-16 text-start">
                <li className="my-2">
                  Shared housing in religious/community centers: affordable,
                  cultural, rules apply.
                </li>
                <li>Less security, may have to follow particular rules.</li>
              </div>
              <div className="bg-primary-50 absolute bottom-0 left-0 right-0 text-[10px] p-2">
                <span>
                  Around <span className="font-bold">$700-$1300+</span> /month
                </span>
              </div>
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-6">
          <p className="font-bold text-xl">Where would you like to live?</p>
          <div className="flex flex-nowrap gap-10 overflow-x-scroll no-scrollbar">
            <div className="border border-secondary-50 rounded-10 p-4 w-[350px] text-center flex flex-col gap-2">
              <span className="text-base">
                <LocationIcon /> Within City Center
              </span>
              <hr />
              <div className="text-start flex flex-col gap-4 justify-evenly">
                <span className="flex gap-2 items-center">
                  <Image src={DistanceIcon} alt="distanceIcon" /> Under 3 miles
                </span>
                <span className="flex gap-2 items-center">
                  <Image src={ShoePrint} alt="shoePrintIcon" /> Under 30 mins of
                  walking distance
                </span>
              </div>
            </div>
            <div className="border border-secondary-50 rounded-10 p-4 w-[350px] text-center flex flex-col gap-2">
              <span className="text-base">
                <LocationIcon /> Within Suburbs
              </span>
              <hr />
              <div className="text-start flex flex-col gap-4 justify-evenly">
                <span className="flex gap-2 items-center">
                  <Image src={DistanceIcon} alt="distanceIcon" /> Under 40 miles
                </span>
                <span className="flex gap-2 items-center">
                  <Image src={ShoePrint} alt="shoePrintIcon" /> Upto 40 mins of
                  travel
                </span>
              </div>
            </div>
            <div className="border border-secondary-50 rounded-10 p-4 w-[350px] text-center flex flex-col gap-2">
              <span className="text-base">
                <LocationIcon /> Custom Distance
              </span>
              <hr />
              <div className="text-start flex flex-col gap-4 justify-evenly">
                <span className="flex gap-2 items-center">
                  <Image src={DistanceIcon} alt="distanceIcon" />{" "}
                  <input
                    type="text"
                    placeholder="Enter approx. distance(in miles)"
                    className="w-full bg-transparent outline-none"
                  />
                </span>
                <span className="flex gap-2 items-center">
                  <Image src={ShoePrint} alt="shoePrintIcon" />{" "}
                  <input
                    type="text"
                    placeholder="Enter approx. time(in min)"
                    className="w-full bg-transparent outline-none"
                  />
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
