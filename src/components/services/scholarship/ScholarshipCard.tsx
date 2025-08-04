import React, { useState, useEffect } from "react";
import Image from "next/image";
import CloseIcon from "@mui/icons-material/Close";
import Pagination from "@mui/material/Pagination";
import NotFoundImage from "../../../../public/icons/no-item-found.svg";
import { useLazyConvertCurrencyQuery } from "@/store/api/toolsApi";
import PaymentsIcon from '@mui/icons-material/Payments';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import PublicIcon from '@mui/icons-material/Public';
import SchoolIcon from '@mui/icons-material/School';
import MilitaryTechIcon from '@mui/icons-material/MilitaryTech';
import AccountBalanceIcon from '@mui/icons-material/AccountBalance';

interface ScholarshipCardProps {
  selectedFilters: any;
  onFilterRemove: (title: string, filter: string) => void;
  scholarships: any[];
  isLoading: boolean;
}

// Country to flag mapping
const countryFlagMap: { [key: string]: { url: string; alt: string } } = {
  "Global": {
    url: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d9/Font_Awesome_5_solid_globe.svg/32px-Font_Awesome_5_solid_globe.svg.png",
    alt: "Global Flag"
  },
  "USA": {
    url: "https://flagcdn.com/w20/us.png",
    alt: "USA Flag"
  },
  "Canada": {
    url: "https://flagcdn.com/w20/ca.png",
    alt: "Canada Flag"
  },
  "Australia": {
    url: "https://flagcdn.com/w20/au.png",
    alt: "Australia Flag"
  },
  "Germany": {
    url: "https://flagcdn.com/w20/de.png",
    alt: "Germany Flag"
  },
  "UK": {
    url: "https://flagcdn.com/w20/gb.png",
    alt: "UK Flag"
  },
  "New Zealand": {
    url: "https://flagcdn.com/w20/nz.png",
    alt: "New Zealand Flag"
  },
  "Ireland": {
    url: "https://flagcdn.com/w20/ie.png",
    alt: "Ireland Flag"
  },
  "France": {
    url: "https://flagcdn.com/w20/fr.png",
    alt: "France Flag"
  }
};

function getScholarshipsPerPage() {
  if (typeof window === "undefined") return 9; // SSR fallback
  const width = window.innerWidth;
  if (width >= 1024) return 9; // desktop
  if (width >= 768) return 10; // tablet
  return 9; // mobile and default
}

const ScholarshipCard: React.FC<ScholarshipCardProps> = ({
  selectedFilters,
  onFilterRemove,
  scholarships,
  isLoading,
}) => {
  const [currentPage, setCurrentPage] = useState(1);
  const [scholarshipsPerPage, setScholarshipsPerPage] = useState(getScholarshipsPerPage());
  const [convertedScholarships, setConvertedScholarships] = useState<any[]>([]);
  const [fetchConversion] = useLazyConvertCurrencyQuery();

  // Listen for resize to update scholarshipsPerPage
  useEffect(() => {
    function handleResize() {
      setScholarshipsPerPage(getScholarshipsPerPage());
    }
    window.addEventListener("resize", handleResize);
    // Set on mount in case SSR mismatch
    handleResize();
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    const convertCurrencies = async () => {
      const updatedScholarships = await Promise.all(
        scholarships.map(async (scholarship) => {
          const { TuitionFeesCoverage, TuitionFeesCurrencyCode } = scholarship;

          if (!TuitionFeesCurrencyCode || TuitionFeesCoverage.includes("%")) {
            return { ...scholarship, convertedAmount: TuitionFeesCoverage };
          }

          const amountMatch = TuitionFeesCoverage.match(/(\d[\d,]*)/);
          const amount = amountMatch ? parseInt(amountMatch[0].replace(/,/g, ""), 10) : 0;

          if (amount) {
            const result = await fetchConversion({
              from: TuitionFeesCurrencyCode,
              to: "INR",
              amount,
            }).unwrap();

            return {
              ...scholarship,
              convertedAmount: `${result?.convertedAmount || amount} INR`,
            };
          }

          return { ...scholarship, convertedAmount: TuitionFeesCoverage };
        })
      );

      setConvertedScholarships(updatedScholarships);
    };

    convertCurrencies();
  }, [scholarships, fetchConversion]);

  const pageCount = Math.ceil(scholarships.length / scholarshipsPerPage);

  const displayedScholarships = scholarships.slice(
    (currentPage - 1) * scholarshipsPerPage,
    currentPage * scholarshipsPerPage
  );

  const formatAmount = (amount: number | string | undefined) => {
    if (!amount) return "";
    const numberAmount = typeof amount === "string" ? parseFloat(amount) : amount;
    const roundedAmount = Math.round(numberAmount);
    return new Intl.NumberFormat("en-IN").format(roundedAmount);
  };

  const handleViewDetails = (title: string) => {
    const universitySlug = title.toLowerCase().replace(/ /g, "-");
    if (typeof window !== "undefined") {
      window.location.href = `/scholarships/${universitySlug}`;
    }
  };

  const handlePageChange = (
    event: React.ChangeEvent<unknown>,
    value: number
  ) => {
    setCurrentPage(value);
    const filterDiv = document.getElementById('filter');
    if (filterDiv) {
      const y = filterDiv.getBoundingClientRect().top + window.pageYOffset - 80;
      window.scrollTo({ top: y, behavior: "smooth" });
    } else {
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    }
  };

  // Helper to get flag info for a country
  const getFlagForCountry = (country: string) => {
    // Try to match ignoring case and whitespace
    const normalized = country.trim().toLowerCase();
    for (const key of Object.keys(countryFlagMap)) {
      if (key.toLowerCase() === normalized) {
        return countryFlagMap[key];
      }
    }
    // fallback: show globe for unknown
    return countryFlagMap["Global"];
  };

  return (
    <div className="px-4 md:px-8 lg:px-20">
      <div className="pt-2">
        <div className="flex justify-between py-2 ">
          <p className="text-[#3A3A3A] font-bold text-lg md:text-xl">
            {scholarships.length} Scholarships Found
          </p>
        </div>

        <div className="flex flex-wrap gap-2 mb-4">
          {Object.keys(selectedFilters).map((category) =>
            selectedFilters[category].map((filter: string, index: number) => (
              <div
                key={`${category}-${filter}`}
                className="border px-3 py-1 rounded-full flex items-center text-sm md:text-base"
              >
                <span className="text-[#3A3A3A] mr-1">{category}:</span>
                <span className="text-[#3A3A3A]">{filter}</span>
                <button
                  className="ml-2 text-sm font-bold"
                  onClick={() => onFilterRemove(category, filter)}
                >
                  <CloseIcon fontSize="small" />
                </button>
              </div>
            ))
          )}
        </div>
        {displayedScholarships.length > 0 && !isLoading && (
          <div className='grid grid-cols-1  md:grid-cols-2 lg:grid-cols-3 gap-5'>
            {displayedScholarships.map((scholarship, index) => (
              <div
                key={index}
                className="rounded-2xl border border-[#E6E6E6] bg-[#F7FAFF] shadow-[0px_8px_32px_8px_rgba(0,0,0,0.08)] hover:shadow-[0px_8px_32px_8px_rgba(0,0,0,0.14)] transition duration-300 ease-in-out lg:mt-16 mt-8 p-4"
              >
                <div className="flex justify-center items-center text-center mb-2">
                  <a href={`/scholarships/${scholarship.title.toLowerCase().replace(/ /g, "-")}`} className="text-xl font-bold text-[#02347D] truncate overflow-hidden whitespace-nowrap w-[330px] hover:underline">
                    {scholarship.title}
                  </a>
                </div>
                <div className="flex justify-center items-center text-lg text-gray-500 my-2">
                  <span className="text-xs text-[#3A3A3AB2]">Provided by {scholarship.sourceCategory}</span>
                  <span className="ml-2 text-[#4479CE]">
                    <AccountBalanceIcon className='w-4 h-4' />
                  </span>
                </div>
                <div className='flex flex-col justify-center items-center text-center py-4'>
                  <div className="grid grid-cols-2 gap-5 text-sm ">
                    <div className="flex items-center text-[#4479CE]">
                      <PaymentsIcon className='w-4 h-4' />
                      <span className="text-[#3A3A3AB2] text-xs px-2">Partial Funding </span>
                    </div>
                    <div className="flex items-center gap-2 text-[#4479CE]">
                      <MilitaryTechIcon className='w-4 h-4' />
                      <span className="text-[#3A3A3AB2] text-xs">Merit-Based</span>
                    </div>
                    <div className="flex items-center text-[#4479CE]">
                      <AccessTimeIcon className='w-4 h-4' />
                      <span className="text-[#3A3A3AB2] text-xs px-2 ">{scholarship.deadline}</span>
                    </div>
                    <div className="flex items-center text-[#4479CE]">
                      <SchoolIcon className='w-4 h-4' />
                      <span className="text-[#3A3A3AB2] text-xs px-2">{scholarship.courseLevel}</span>
                    </div>
                    <div className="flex items-center text-[#4479CE]">
                      <PublicIcon className='w-4 h-4' />
                      <span className="text-[#3A3A3AB2] text-xs px-2">{scholarship.country}</span>
                      {/* Country flag logic */}
                      {(() => {
                        // If country is missing, or is "Global", or contains multiple countries, don't show flag
                        if (
                          !scholarship.country ||
                          scholarship.country === "Global" ||
                          (scholarship.country.includes(","))
                        ) {
                          return <></>;
                        }
                        const flag = getFlagForCountry(scholarship.country);
                        return (
                          <img
                            src={flag.url}
                            alt={flag.alt}
                            className="ml-1 w-4 h-3"
                            style={{ objectFit: "cover" }}
                          />
                        );
                      })()}
                    </div>
                    {/* <div className="flex items-center text-[#4479CE]">
                      <SchoolIcon className='w-4 h-4' />
                      <span className="text-[#3A3A3AB2] text-xs px-2">{scholarship.courseLevel}</span>
                    </div> */}
                  </div>
                </div>
                <div className="pt-7 w-full">
                  <button
                    className=" bg-custom-effect text-white text-xs font-bold py-2 px-4 rounded-lg w-full"
                    onClick={() => handleViewDetails(scholarship.title)}
                  >
                    Know more about {scholarship.title}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
        {isLoading ? (
          <div className="relative h-[500px] w-full flex justify-center items-center">
            ...Loading
          </div>
        ) : displayedScholarships.length === 0 && !isLoading ? (
          <div className="text-center flex flex-col gap-2 justify-center items-center w-full p-10 border rounded-lg shadow-md hover:shadow-[0px_8px_32px_8px_#00000014] transition duration-300 ease-in-out">
            <Image
              src={NotFoundImage}
              alt="not-found-image"
              width={300}
              height={400}
            />
            <p className="h-12 font-bold text-4xl mt-6 text-gradient">
              Scholarships Not Found
            </p>
            <p className="w-full text-center text-xl">
              Please select valid filters
            </p>
          </div>
        ) : null}
      </div>
      <div className="flex justify-center mt-8">
        <Pagination
          count={pageCount}
          page={currentPage}
          onChange={handlePageChange}
          color="primary"
        />
      </div>
    </div>
  );
};

export default ScholarshipCard;
