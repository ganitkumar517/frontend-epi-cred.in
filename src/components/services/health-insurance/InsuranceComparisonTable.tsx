"use client";

import React, { useState } from 'react';
import Accordion from '@mui/material/Accordion';
import AccordionSummary from '@mui/material/AccordionSummary';
import AccordionDetails from '@mui/material/AccordionDetails';
import Table from '@mui/material/Table';
import TableHead from '@mui/material/TableHead';
import TableBody from '@mui/material/TableBody';
import TableRow from '@mui/material/TableRow';
import TableCell from '@mui/material/TableCell';
import { Add, Remove } from '@mui/icons-material';
import Image from 'next/image';

// Define TypeScript interfaces for the data structures
interface Company {
  name: string;
  logo: string;
  content: Feature[];
  headerName: string;
}

interface Feature {
  name: string;
  tableContent: { headerName: string; context: string }[];
}

interface SelectedCountry {
  companies: Company[];
}

interface InsuranceComparisonTableProps {
  selectedCountry: any;
}

const InsuranceComparisonTable: React.FC<InsuranceComparisonTableProps> = ({ selectedCountry }) => {
  const [expanded, setExpanded] = useState<string | false>(false);

  const handleChange = (panel: string) => (event: React.SyntheticEvent, isExpanded: boolean) => {
    setExpanded(isExpanded ? panel : false);
  };

  return (
    <div className="flex flex-col justify-center items-center pt-8 py-20">
      <h1 className="text-3xl text-[#3A3A3A] py-10 font-bold px-4 text-center">
        Insurance <span className="text-gradient">Comparison Table</span>
      </h1>
      <div
        className='lg:w-[976px] w-screen lg:p-6 p-0 px-4'
        style={{
          margin: '0 auto',
          boxShadow: '0px 4px 32px 0px #4479CE3D',
          borderRadius: '8px',
        }}
      >
        {/* Main Table */}
        <div className="overflow-x-auto w-full">
          <Table sx={{ borderCollapse: 'separate', borderSpacing: '15px', minWidth: '600px' }} className="table-auto">
            <TableHead>
              <TableRow>
                <TableCell className="bg-[#FDEEFF] text-[#4479CE] !font-bold p-4 !font-sarabun">Feature</TableCell>
                {selectedCountry?.companies?.map((company: Company, index: number) => (
                  <TableCell
                    key={index}
                    align="center"
                    className={`lg:!p-4 !p-0 ${index % 2 === 0
                      ? 'bg-[#F7FAFF] text-[#DA00FF]' // Even cell styles
                      : 'bg-[#FDEEFF] text-[#4479CE]' // Odd cell styles
                      }`}
                  >
                    <div className="flex flex-col items-center ">
                      <Image src={company?.logo} alt={company?.name} width={80} height={80} className='object-cover' />
                    </div>
                  </TableCell>
                ))}
              </TableRow>
            </TableHead>
          </Table>
        </div>
        {/* Accordion for Features */}
        {selectedCountry?.companies[0]?.content?.map((feature: Feature, featureIndex: number) => (
          <Accordion
            key={featureIndex}
            expanded={expanded === `panel-${featureIndex}`}
            onChange={handleChange(`panel-${featureIndex}`)}
            style={{ marginBottom: '12px', border: '1px solid #E0E0E0', borderRadius: '8px', marginTop: '10px', boxShadow: 'none' }}
          >
            <AccordionSummary
              expandIcon={
                <div className="bg-[#152329] text-white w-[56px] h-[56px] flex justify-center items-center rounded-lg">
                  {expanded === `panel-${featureIndex}` ? (
                    <Remove />
                  ) : (
                    <Add />
                  )
                  }
                </div>
              }
              aria-controls={`panel-${featureIndex}-content`}
              id={`panel-${featureIndex}-header`}
              className={`border-b border-[#E0E0E0] p-4 !pr-0 !rounded-xl ${expanded === `panel-${featureIndex}` ? "!-mt-1" : ""}`}
              style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}
            >
              <span className={`text-base font-semibold text-[#02347D] md:w-auto text-ellipsis  ${expanded === `panel-${featureIndex}` ? "w-auto whitespace-normal overflow-auto" : "w-[200px] whitespace-nowrap overflow-hidden"}`}>{feature.name}</span>
            </AccordionSummary>
            <AccordionDetails>
              {/* Feature Table for Each Company */}
              <div className="overflow-x-auto w-full">
                <Table sx={{ borderCollapse: 'separate', borderSpacing: '15px', minWidth: '600px' }} className="table-auto">
                  <TableHead>
                    <TableRow>
                      <TableCell className="bg-[#FDEEFF] text-[#4479CE] !font-bold p-4 !font-sarabun text-center">Header</TableCell>
                      {selectedCountry?.companies?.map((company: Company, companyIndex: number) => (
                        <TableCell
                          key={companyIndex}
                          className="bg-[#FDEEFF] text-[#4479CE] !font-bold p-4 !font-sarabun text-center"
                          align="center"
                        >
                          {company?.name}
                        </TableCell>
                      ))}
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {feature?.tableContent?.map((row, rowIndex) => (
                      <TableRow key={rowIndex}>
                        <TableCell
                          className="p-4 !font-sarabun text-center bg-[#FDEEFF] text-[#4479CE] font-bold"
                          style={{ padding: '1rem' }}
                        >
                          {row?.headerName || feature?.name}
                        </TableCell>
                        {selectedCountry?.companies?.map((company: Company, companyIndex: number) => (
                          <TableCell
                            key={companyIndex}
                            className="text-sm !font-sarabun text-center"
                            style={{
                              backgroundColor: companyIndex % 2 === 0 ? '#F7FAFF' : '#FDEEFF',
                              color: companyIndex % 2 === 0 ? '#DA00FF' : '#4479CE',
                              padding: '16px',
                            }}
                          >
                            {company?.content[featureIndex]?.tableContent[rowIndex]?.context}
                          </TableCell>
                        ))}
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>

            </AccordionDetails>
          </Accordion>
        ))}
      </div>
      <style>{`
       .MuiTableCell - root{
       border-bottom: none;
      }
       .MuiAccordionSummary-content.Mui-expanded{
       margin: 0;
       }
      `}</style>
    </div>
  );
};

export default InsuranceComparisonTable;
