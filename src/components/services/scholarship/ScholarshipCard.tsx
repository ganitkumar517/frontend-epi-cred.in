import React, { useState, useEffect } from "react";
import Image from "next/image";
import CloseIcon from "@mui/icons-material/Close";
import Pagination from "@mui/material/Pagination";
import NotFoundImage from "../../../../public/icons/no-item-found.svg";
import { Tooltip } from "@mui/material";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
import { useLazyConvertCurrencyQuery } from "@/store/api/toolsApi";
import Link from "next/link";

interface ScholarshipCardProps {
  selectedFilters: any;
  onFilterRemove: (title: string, filter: string) => void;
  scholarships: any[];
  isLoading: boolean;
}



const ScholarshipCard: React.FC<ScholarshipCardProps> = ({
  selectedFilters,
  onFilterRemove,
  scholarships,
  isLoading,
}) => {
  const [currentPage, setCurrentPage] = useState(1);
  const scholarshipsPerPage = 10;
  const [convertedScholarships, setConvertedScholarships] = useState<any[]>([]);
  const [fetchConversion] = useLazyConvertCurrencyQuery();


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
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <div className="px-4 md:px-8 lg:px-0">
      <div className="pt-2">
        <div className="flex justify-between py-2">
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

        {displayedScholarships.length > 0 && !isLoading ? (
          displayedScholarships.map((scholarship, index) => (
            <div
              key={index}
              className="rounded-2xl border border-[#E6E6E6] hover:bg-[#F7FAFF] lg:mt-16 mt-8 hover:shadow-[0px_8px_32px_8px_#00000014] transition duration-300 ease-in-out"
            >
              <div
                className="md:w-[430px]  h-[36px] p-2 lg:p-[6px_196px_6px_20px] gap-0 rounded-[8px_0px_45px_0px] shadow-[0px_8px_32px_0px_rgba(0,0,0,0.08)]"
                style={{
                  background:
                    "linear-gradient(89.66deg, #AE8625 0.27%, #F7EF8A 28.8%, #D2AC47 82.48%, #EDC967 112.98%)",
                }}
              >
                <p className="text-[#3A3A3A] sm:text-base text-sm font-semibold whitespace-nowrap">
                  Provided by {scholarship.sourceCategory}
                </p>
              </div>

              <div className="sm:p-6 p-4 flex flex-col justify-between ">
                <div className="flex justify-between items-start">
                <Link
  href={`/scholarships/${scholarship.title.toLowerCase().replace(/ /g, "-")}`}
  className="text-xl md:text-2xl text-[#02347D] font-bold"
>
  {scholarship.title}
</Link>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-28 items-start pt-4 ">
                  <div className="w-full md:w-52 text-start">
                    <p className="text-sm md:text-base text-[#757575]">
                      Benefits Worth
                    </p>
                    <p className="text-base text-[#3A3A3A] font-bold">
                      {scholarship.convertedAmount ? `₹ ${formatAmount(scholarship.convertedAmount)}` : scholarship.TuitionFeesCoverage}{" "}
                      <Tooltip
                        title={
                          scholarship.TuitionFeesCoverage &&
                            /^[0-9]+%$/.test(scholarship.TuitionFeesCoverage) // Check if it's a valid percentage
                            ? `Covers ${scholarship.TuitionFeesCoverage} of Tuition Fees (${scholarship.Frequency})`
                            : `₹ ${formatAmount(scholarship.convertedAmount)} (${scholarship.Frequency})`
                        }
                        arrow
                      >
                        <InfoOutlinedIcon
                          fontSize="small"
                          sx={{
                            color: "#757575",
                            marginLeft: "0.rem",
                            cursor: "pointer",
                          }}
                        />
                      </Tooltip>
                    </p>

                  </div>
                  <div className="w-full md:w-52 text-start">
                    <p className="text-sm md:text-base text-[#757575]">
                      Deadline
                    </p>
                    <p className="text-base text-[#3A3A3A] font-bold">
                      {scholarship.deadline}
                    </p>
                  </div>
                  <div className="w-full md:w-52 text-start">
                    <p className="text-sm md:text-base text-[#757575]">
                      Special Restriction
                    </p>
                    <p className="text-base  text-[#3A3A3A] font-bold">
                      {scholarship.specialRestrictions}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-28 items-start pt-4 ">
                  <div className="w-full md:w-52 text-start">
                    <p className="text-sm md:text-base text-[#757575]">
                      Scholarship Type
                    </p>
                    <p className="text-base text-[#3A3A3A] font-bold">
                      {scholarship.scholarshipType}
                    </p>
                  </div>
                  <div className="w-full md:w-52 text-start">
                    <p className="text-sm md:text-base text-[#757575]">
                      Course Level
                    </p>
                    <p className="text-base  text-[#3A3A3A] font-bold">
                      {scholarship.courseLevel}
                    </p>
                  </div>
                  <div className="flex flex-col justify-between  ">
                    <p className="text-sm md:text-base text-[#757575]">
                      Country
                    </p>
                    <div className="text-base text-[#3A3A3A] font-semibold flex items-center">
                      {scholarship.country}
                      {/* Add Tooltip Icon */}
                      {scholarship.NotApplicableinCountries &&
                        scholarship.NotApplicableinCountries !== "None" && (
                          <Tooltip
                            title={`Not applicable in: ${scholarship.NotApplicableinCountries}`}
                            arrow
                          >
                            <InfoOutlinedIcon
                              fontSize="small"
                              sx={{
                                color: "#757575",
                                marginLeft: "0.5rem",
                                cursor: "pointer",
                              }}
                            />
                          </Tooltip>
                        )}
                    </div>
                  </div>
                </div>

                <div className="pt-8 w-full">
                  <button
                    className="bg-white hover:bg-custom-effect text-purple-600 hover:text-white border-gradient p-2 w-full rounded-lg font-bold"
                    onClick={() => handleViewDetails(scholarship.title)}
                  >
                    {scholarship.title}
                  </button>
                </div>
              </div>
            </div>
          ))
        ) : isLoading ? (
          <div className="relative h-[500px] w-full flex justify-center items-center">
            ...Loading
          </div>
        ) : (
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
        )}

        {/* Pagination Component */}
        <div className="flex justify-center mt-8">
          <Pagination
            count={pageCount}
            page={currentPage}
            onChange={handlePageChange}
            color="primary"
          />
        </div>
      </div>
    </div>
  );
};

export default ScholarshipCard;
