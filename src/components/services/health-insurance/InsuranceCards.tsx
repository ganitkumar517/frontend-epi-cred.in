'use client';
import React, { useState, useEffect } from 'react';
import CheckIcon from '@mui/icons-material/Check';
import AddIcon from '@mui/icons-material/Add';
import RemoveIcon from '@mui/icons-material/Remove';
import SendIcon from '@mui/icons-material/Send';
import Image from 'next/image';

interface TableContentItem {
  headerName: string;
  context: string;
}

interface Content {
  name: string;
  tableContent: TableContentItem[];
}

interface Company {
  name: string;
  logo: string;
  points: string[];
  content: Content[];
}

interface SelectedCountry {
  countryName: string;
  companies: Company[];
}

interface Props {
  selectedCountry: SelectedCountry;
}

const InsuranceCards = ({ selectedCountry }: Props) => {
  // Initialize showFeatures with false for each company
  const [showFeatures, setShowFeatures] = useState<boolean[]>(
    selectedCountry?.companies ? Array(selectedCountry.companies.length).fill(false) : []
  );
  const [expandedSections, setExpandedSections] = useState<{ [key: number]: number[] }>({});

  // Reset states when selectedCountry changes
  useEffect(() => {
    setShowFeatures(
      selectedCountry?.companies ? Array(selectedCountry.companies.length).fill(false) : []
    );
    setExpandedSections({});
  }, [selectedCountry]);

  const toggleFeatures = (cardIndex: number) => {
    setShowFeatures((prev) => {
      const newState = [...prev];
      newState[cardIndex] = !newState[cardIndex];
      if (!newState[cardIndex]) {
        setExpandedSections((prev) => {
          const newExpanded = { ...prev };
          delete newExpanded[cardIndex];
          return newExpanded;
        });
      }
      return newState;
    });
  };

  const toggleSection = (cardIndex: number, sectionIndex: number) => {
    setExpandedSections((prev) => {
      const currentSections = prev[cardIndex] || [];
      const newSections = currentSections.includes(sectionIndex)
        ? currentSections.filter((i) => i !== sectionIndex)
        : [...currentSections, sectionIndex];
      return { ...prev, [cardIndex]: newSections };
    });
  };

  return (
    <div className="mt-16 flex flex-col xl:flex-row items-start gap-8 ">
      <div className='flex flex-col gap-8 w-full '>
        {selectedCountry?.companies
          ?.slice(0, Math.ceil((selectedCountry.companies.length || 0) / 2))
          .map((company, cardIndex) => (
            <div
              key={company.name}
              className="xl:w-[600px] w-full md:p-6 p-4 rounded-2xl flex flex-col  "
              style={{ boxShadow: '0px 4px 32px 0px #E4EEFF' }}
            >
              <div className="flex justify-between items-center">
                <h3 className="md:text-2xl text-xl font-semibold">{company.name}</h3>
                <Image src={company.logo} alt={`${company.name} logo`} width={120} height={60} />
              </div>

              <div className="flex flex-col md:flex-row justify-between gap-4 md:gap-0 md:items-center items-start mt-4">
                <div className="space-y-2">
                  {company.points.map((text, index) => (
                    <div key={index} className="flex items-start gap-2">
                      <CheckIcon className="text-[#2E9B2B] mt-1" />
                      <p className="text-sm">{text}</p>
                    </div>
                  ))}
                </div>
                <a href='#form'>
                  <button className="shin bg-custom-effect p-2 w-full sm:w-[180px] rounded-lg text-white font-bold hover:scale-105 transition-custom">
                    Apply Now
                  </button>
                </a>
              </div>

              <p
                onClick={() => toggleFeatures(cardIndex)}
                className="text-[#2E9B2B] text-sm my-5 cursor-pointer"
              >
                {showFeatures[cardIndex] ? 'Hide features ▲' : 'View all features ›'}
              </p>

              {showFeatures[cardIndex] && (
                <div className="mt-4 space-y-4">
                  {company.content.map((section, sectionIndex) => (
                    <div key={sectionIndex} className="border rounded-md p-3">
                      <div
                        className="flex justify-between items-center cursor-pointer"
                        onClick={() => toggleSection(cardIndex, sectionIndex)}
                      >
                        <h4 className="font-light text-base text-[#3a3a3a]">
                          ✔  {section.name}
                        </h4>
                        <span className="text-[#3a3a3a]">
                          {expandedSections[cardIndex]?.includes(sectionIndex) ? (
                            <RemoveIcon />
                          ) : (
                            <AddIcon />
                          )}
                        </span>
                      </div>
                      {expandedSections[cardIndex]?.includes(sectionIndex) && (
                        <ul className="ml-1 mt-4 space-y-3 list-inside">
                          {Array.isArray(section.tableContent) &&
                            section.tableContent.length > 0 &&
                            section.tableContent.map((item, idx) => (
                              <li key={idx} className="flex justify-between items-center gap-2 text-sm ">
                                <div className='flex gap-3  items-start max-w-[200px] w-full'>
                                  <SendIcon className="text-[#1F3F77] text-sm mt-1" />
                                  <p className="font-semibold  md:text-sm text-xs ">{item.headerName || section.name}</p>

                                </div>

                                <span className='md:text-sm text-xs max-w-[200px] w-full'>{item.context}</span>
                              </li>
                            ))}
                        </ul>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
      </div>
      <div className='flex flex-col gap-8 w-full'>
        {selectedCountry?.companies
          ?.slice(Math.ceil((selectedCountry.companies.length || 0) / 2), selectedCountry.companies.length)
          .map((company, idx) => {
            const cardIndex = idx + Math.ceil((selectedCountry.companies.length || 0) / 2);
            return (
              <div
                key={company.name}
                className="xl:w-[600px] w-full md:p-6 p-4 rounded-2xl flex flex-col "
                style={{ boxShadow: '0px 4px 32px 0px #E4EEFF' }}
              >
                <div className="flex justify-between items-center">
                  <h3 className="text-2xl font-semibold">{company.name}</h3>
                  <Image src={company.logo} alt={`${company.name} logo`} width={120} height={60} />
                </div>

                <div className="flex flex-col md:flex-row justify-between gap-4 md:gap-0 md:items-center items-start mt-4">
                  <div className="space-y-2">
                    {company.points.map((text, index) => (
                      <div key={index} className="flex items-start gap-2">
                        <CheckIcon className="text-[#2E9B2B] mt-1" />
                        <p className="text-sm">{text}</p>
                      </div>
                    ))}
                  </div>
                  <a href='#form'>
                    <button className="shin bg-custom-effect p-2 w-full sm:w-[180px] rounded-lg text-white font-bold hover:scale-105 transition-custom">
                      Apply Now
                    </button>
                  </a>
                </div>

                <p
                  onClick={() => toggleFeatures(cardIndex)}
                  className="text-[#2E9B2B] text-sm my-5 cursor-pointer"
                >
                  {showFeatures[cardIndex] ? 'Hide features ▲' : 'View all features ›'}
                </p>

                {showFeatures[cardIndex] && (
                  <div className="mt-4 space-y-4">
                    {company.content.map((section, sectionIndex) => (
                      <div key={sectionIndex} className="border rounded-md p-3">
                        <div
                          className="flex justify-between items-center cursor-pointer"
                          onClick={() => toggleSection(cardIndex, sectionIndex)}
                        >
                          <h4 className="font-light text-base text-[#3a3a3a]">
                            ✔  {section.name}
                          </h4>
                          <span className="text-[#3a3a3a]">
                            {expandedSections[cardIndex]?.includes(sectionIndex) ? (
                              <RemoveIcon />
                            ) : (
                              <AddIcon />
                            )}
                          </span>
                        </div>
                        {expandedSections[cardIndex]?.includes(sectionIndex) && (
                          <ul className="ml-1 mt-4 space-y-3 list-inside">
                            {Array.isArray(section.tableContent) &&
                              section.tableContent.length > 0 &&
                              section.tableContent.map((item, idx) => (
                                <li key={idx} className="flex justify-between items-center gap-2   ">
                                  <div className='flex gap-3  items-start max-w-[200px] w-full '>
                                    <SendIcon className="text-[#1F3F77] text-sm mt-1 " />
                                    <p className="font-semibold  md:text-sm text-xs">{item.headerName || section.name}</p>

                                  </div>

                                  <span className='md:text-sm text-xs max-w-[200px] w-full'>{item.context}</span>
                                </li>
                              ))}
                          </ul>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )
          })}
      </div>
    </div>
  );
};

export default InsuranceCards;