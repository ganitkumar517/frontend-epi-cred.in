import React, { useState, useEffect } from "react";
import LocationIcon from "@mui/icons-material/FmdGood";
import DistanceIcon from "../../../public/coast-of-living/distance-Icon.svg";
import ShoePrint from "../../../public/coast-of-living/shoe-print.svg";
import Image, { StaticImageData } from "next/image";
const OnCampusImage = "https://res.cloudinary.com/dydvnnl6r/image/upload/v1732863456/coast-of-living/accommodation/dgf6ofm0b82ucaticmv8.svg";
const sharedApartmentImage = "https://res.cloudinary.com/dydvnnl6r/image/upload/v1732863459/coast-of-living/accommodation/dgwlml2eh1raxw4cbn5t.svg";
const privateApartmentImage = "https://res.cloudinary.com/dydvnnl6r/image/upload/v1732863449/coast-of-living/accommodation/mej27ww9tj5n0v5iazn1.svg";
const othersImage = "https://res.cloudinary.com/dydvnnl6r/image/upload/v1732863458/coast-of-living/accommodation/fsj58gvgbrevtjyqc2za.svg";
import OnCampusIcon from "../../../public/coast-of-living/on-campus-Icon.svg";
import SharedApartmentIcon from "../../../public/coast-of-living/shared-apartment-Icon.svg";
import PrivateApartmentIcon from "../../../public/coast-of-living/private-apartment-icon.svg";
import OtherApartmentIcon from "../../../public/coast-of-living/other-icon.svg";
import CalculatorDialogue from "./CalculatorDialogue";
import MobileCalculatorDialogue from "./MobileCalculatorDialogue";

// Interface for accomodation card component
interface AccommodationCardProps {
  imageSrc: string;
  iconSrc: StaticImageData;
  title: string;
  details: React.ReactNode;
  priceRange: string;
  selected: boolean;
  onClick: () => void;
}
// Initialising the accomodation card component
const AccommodationCard: React.FC<AccommodationCardProps> = ({
  imageSrc,
  iconSrc,
  title,
  details,
  priceRange,
  selected,
  onClick,
}) => (
  <div
    className={`border ${selected ? "border-gradient" : "border-[#E6E6E6]"
      } rounded-10 p-2 md:w-52 sm:w-60 w-60   text-center flex justify-between py-3 flex-col shrink-0 relative cursor-pointer overflow-hidden`}
    onClick={
      title === "Shared Apartments" || title === "Private Apartments"
        ? () => { }
        : onClick
    }
  >
    <Image
      src={imageSrc}
      alt={title}
      width={202}
      height={160}
      className="rounded-10 md:h-[160px] md:w-[202px] w-full"
    />
    <span className="font-bold flex gap-2 items-center text-sm my-2 text-[#02347D]">
      <Image src={iconSrc} alt={`${title} icon`} /> {title}
    </span>
    <div className="text-xs mb-16 text-start">{details}</div>
    <div className="bg-primary-50 absolute bottom-0 left-0 right-0 text-xs p-2">
      <span className="text-[#4479CE]">
        Around <span className="font-bold">{priceRange}</span> /month
      </span>
    </div>
  </div>
);

// Interface for location card component
interface LocationOptionProps {
  title: string;
  distance: React.ReactNode;
  time: React.ReactNode;
  selected: boolean;
  onClick: () => void;
}
// Initialising the locations card component
const LocationOption: React.FC<LocationOptionProps> = ({
  title,
  distance,
  time,
  selected,
  onClick,
}) => (
  <div
    className={`border ${selected ? "border-gradient" : "border-[#E6E6E6]"
      } rounded-10 p-4 w-[350px] text-center flex flex-col gap-2 cursor-pointer`}
    onClick={onClick}
  >
    <span className="text-sm text-[#02347D]">
      <LocationIcon className="text-[#4479CE]" /> {title}
    </span>
    <hr />
    <div className="text-start flex flex-col gap-4 justify-evenly">
      <span className="flex gap-2 items-center">
        <Image src={DistanceIcon} alt="distanceIcon" /> {distance}
      </span>
      <span className="flex gap-2 items-center">
        <Image src={ShoePrint} alt="shoePrintIcon" /> {time}
      </span>
    </div>
  </div>
);

// Type safe accomodation props
interface AccommodationTabProps {
  setPayload: (payload: any) => void;
  costData: { data: number } | null;
  payload: any
}

// Accomodation Tab component (parent component)
const AccommodationTab: React.FC<AccommodationTabProps> = ({ setPayload, costData , payload }) => {
  // State management for accomodatioType and distance and time
  const [accommodationType, setAccommodationType] = useState<{
    name: string;
    value: string;
  }>({
    name: payload?.accommodationType?.name || "onCampus", 
    value: payload?.accommodationType?.value || "none", 
  });
  const [distance, setDistance] = useState<number | string>(payload?.distance || 3);
  const [time, setTime] = useState<number | string>(payload?.time || 40);


  useEffect(() => {
    setPayload((prev: any) => ({
      ...prev,
      accommodationType: {
        [accommodationType.name]: accommodationType.value,
      },
      distance: distance,
      time: time
    }));
  }, [accommodationType, distance, time])

  // 5 functions to handle accomodationType, time and distance changes
  const handleAccommodationChange = (name: string, value: string) => {
    setAccommodationType({ name, value });
  };

  const handleDistanceChange = (value: number | string) => {
    setDistance(value);
    setPayload((prev: any) => ({
      ...prev,
      distance: value,
    }));
  };

  const handleCustomDistanceChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    setDistance(e.target.value);
  };

  const handleTimeChange = (value: number | string) => {
    setTime(value);
  };
  const handleCustomTimeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setTime(e.target.value);
  };

  return (
    <div className="font-montserrat  ">
      <h5 className="sm:text-3xl text-xl font-bold sm:mb-12 mb-6">Accommodation</h5>
      <div className="flex flex-col gap-12">
        <CalculatorDialogue step={0} costData={costData?.data} />

        <div className="flex flex-col gap-6 ">
          <p className="font-bold sm:text-xl text-[#02347D]">Accommodation Type</p>
          <div className="flex lg:gap-8 sm:gap-20 gap-6 py-4 lg:flex-nowrap flex-wrap lg:overflow-x-auto sm:pl-10  lg:pl-0  ">
            <AccommodationCard
              imageSrc={OnCampusImage}
              iconSrc={OnCampusIcon}
              title="On-Campus"
              details={
                <>
                  <li className="my-2">
                    University-managed housing, convenient location.
                  </li>
                  <li className="my-2">
                    More security, more interaction with the students.
                  </li>
                </>
              }
              priceRange="$500-$1000+"
              selected={accommodationType.name === "onCampus"}
              onClick={() => handleAccommodationChange("onCampus", "none")}
            />
            <AccommodationCard
              imageSrc={sharedApartmentImage}
              iconSrc={SharedApartmentIcon}
              title="Shared Apartments"
              details={
                <>
                  <li className="my-2">
                    Sharing a house or apartment with non-relatives.
                  </li>
                  <div className="grid grid-cols-2 gap-2">
                    <div className="text-xs md:text-[10px] flex justify-evenly align-middle">
                      <input
                        type="radio"
                        name="roommates"
                        value="1"
                        onChange={() =>
                          handleAccommodationChange(
                            "sharedApartments",
                            "sharingWith1"
                          )}
                        checked={
                          accommodationType.name === "sharedApartments" &&
                          accommodationType.value === "sharingWith1"
                        }
                      />{" "}
                      1 Roommate
                    </div>
                    <div className="text-xs   md:text-[10px] flex justify-evenly align-middle">
                      <input
                        type="radio"
                        name="roommates"
                        value="2"
                        onChange={() =>
                          handleAccommodationChange(
                            "sharedApartments",
                            "sharingWith2"
                          )}
                        checked={
                          accommodationType.name === "sharedApartments" &&
                          accommodationType.value === "sharingWith2"
                        }
                      />{" "}
                      2 Roommates
                    </div>
                    <div className="text-xs md:text-[10px] flex justify-evenly align-middle">
                      <input
                        type="radio"
                        name="roommates"
                        value="3"
                        onChange={() =>
                          handleAccommodationChange(
                            "sharedApartments",
                            "sharingWith3"
                          )}
                        checked={
                          accommodationType.name === "sharedApartments" &&
                          accommodationType.value === "sharingWith3"
                        }
                      />{" "}
                      3 Roommates
                    </div>
                    <div className="text-xs  md:text-[10px] flex justify-evenly align-middle">
                      <input
                        type="radio"
                        name="roommates"
                        value="4"
                        onChange={() =>
                          handleAccommodationChange(
                            "sharedApartments",
                            "sharingWith4"
                          )}
                        checked={
                          accommodationType.name === "sharedApartments" &&
                          accommodationType.value === "sharingWith4"
                        }
                      />{" "}
                      4 Roommates
                    </div>
                  </div>
                </>
              }
              priceRange="$400-$800+"
              selected={accommodationType.name === "sharedApartments"}
              onClick={() =>
                handleAccommodationChange(
                  "sharedApartments",
                  accommodationType.value
                )
              }
            />
            <AccommodationCard
              imageSrc={privateApartmentImage}
              iconSrc={PrivateApartmentIcon}
              title="Private Apartments"
              details={
                <>
                  <li className="my-3">
                    Self-contained units with separate sleeping, living, and
                    cooking areas.
                  </li>
                  <div className="grid grid-cols-2 gap-2">
                    <div className="text-xs  md:text-[10px] flex justify-evenly align-middle">
                      <input
                        type="radio"
                        name="apartmentType"
                        value="studio"
                        onChange={() =>
                          handleAccommodationChange(
                            "privateApartments",
                            "studio"
                          )
                        }
                        checked={
                          accommodationType.name === "privateApartments" &&
                          accommodationType.value === "studio"
                        }
                      />{" "}
                      Studio
                    </div>
                    <div className="text-xs  md:text-[10px] flex justify-evenly align-middle">
                      <input
                        type="radio"
                        name="apartmentType"
                        value="1BHK"
                        onChange={() =>
                          handleAccommodationChange("privateApartments", "1BHK")
                        }
                        checked={
                          accommodationType.name === "privateApartments" &&
                          accommodationType.value === "1BHK"
                        }
                      />{" "}
                      1 BHK
                    </div>
                    <div className="text-xs md:text-[10px] flex justify-evenly align-middle">
                      <input
                        type="radio"
                        name="apartmentType"
                        value="2BHK"
                        onChange={() =>
                          handleAccommodationChange("privateApartments", "2BHK")
                        }
                        checked={
                          accommodationType.name === "privateApartments" &&
                          accommodationType.value === "2BHK"
                        }
                      />{" "}
                      2 BHK
                    </div>
                    <div className="text-xs md:text-[10px] flex justify-evenly align-middle">
                      <input
                        type="radio"
                        name="apartmentType"
                        value="3BHK+"
                        onChange={() =>
                          handleAccommodationChange(
                            "privateApartments",
                            "3BHK"
                          )
                        }
                        checked={
                          accommodationType.name === "privateApartments" &&
                          accommodationType.value === "3BHK"
                        }
                      />{" "}
                      3 BHK
                    </div>
                  </div>
                </>
              }
              priceRange="$600-$3000+"
              selected={accommodationType.name === "privateApartments"}
              onClick={() =>
                handleAccommodationChange(
                  "privateApartments",
                  accommodationType.value
                )
              }
            />
            <AccommodationCard
              imageSrc={othersImage}
              iconSrc={OtherApartmentIcon}
              title="Others"
              details={
                <>
                  <li className="my-2">
                    Shared housing in religious/community centers: affordable,
                    cultural, rules apply.
                  </li>
                  <li>Less security, may have to follow particular rules.</li>
                </>
              }
              priceRange="$700-$1300+"
              selected={accommodationType.name === "others"}
              onClick={() => handleAccommodationChange("others", "none")}
            />
          </div>
        </div>
        <div className="flex flex-col gap-6">
          <p className="font-bold text-xl text-[#02347D]">Where would you like to live?</p>
          <div className="flex lg:flex-nowrap flex-wrap gap-10 sm:pl-10 lg:pl-0 ">
            <LocationOption
              title="Within City Center"
              distance="Under 3 miles"
              time="Under 30 mins of walking distance"
              selected={distance === 3}
              onClick={() => {
                handleDistanceChange(3), handleTimeChange(40);
              }}
            />
            <LocationOption
              title="Within Suburbs"
              distance="Under 40 miles"
              time="Up to 120 mins of travel"
              selected={distance === 40}
              onClick={() => {
                handleDistanceChange(40), handleTimeChange(120);
              }}
            />
            <LocationOption
              title="Custom Distance"
              distance={
                <input
                  type="text"
                  placeholder="Enter approx. distance(in miles)"
                  className="w-full bg-transparent outline-none"
                  value={`${distance}`}
                  onChange={handleCustomDistanceChange}
                />
              }
              time={
                <input
                  type="text"
                  placeholder="Enter approx. time"
                  className="w-full bg-transparent outline-none"
                  value={`${time}`}
                  onChange={handleCustomTimeChange}
                />
              }
              selected={distance === null}
              onClick={() => { }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default AccommodationTab;
