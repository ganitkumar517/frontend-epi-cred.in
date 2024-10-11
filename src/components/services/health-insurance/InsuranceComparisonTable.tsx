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
    <div className="flex flex-col justify-center items-center pt-8">
      <h1 className="text-3xl text-[#3A3A3A] py-10 font-bold">
        Insurance <span className="text-gradient">Comparison Table</span>
      </h1>
      <div
        style={{
          width: '976px',
          margin: '0 auto',
          padding: '24px',
          boxShadow: '0px 4px 32px 0px #4479CE3D',
          borderRadius: '8px',
        }}
      >
        {/* Main Table */}
        <Table sx={{ borderCollapse: 'separate', borderSpacing: '15px' }}>
          <TableHead>
            <TableRow>
              <TableCell className="bg-[#FDEEFF] text-[#4479CE] !font-bold p-4 !font-sarabun">Feature</TableCell>
              {selectedCountry.companies.map((company: Company, index: number) => (
                <TableCell
                  key={index}
                  align="center"
                  className={`p-4 ${index % 2 === 0
                    ? 'bg-[#F7FAFF] text-[#DA00FF]' // Even cell styles
                    : 'bg-[#FDEEFF] text-[#4479CE]' // Odd cell styles
                    }`}
                >
                  <div className="flex flex-col items-center ">
                    <Image src={company.logo} alt={company.name} width={80} height={80} />
                  </div>
                </TableCell>
              ))}
            </TableRow>
          </TableHead>
        </Table>

        {/* Accordion for Features */}
        {selectedCountry.companies[0].content.map((feature: Feature, featureIndex: number) => (
          <Accordion
            key={featureIndex}
            expanded={expanded === `panel-${featureIndex}`}
            onChange={handleChange(`panel-${featureIndex}`)}
            style={{ marginBottom: '12px', border: '1px solid #E0E0E0', borderRadius: '8px', marginTop: '10px', boxShadow: 'none' }}
          >
            <AccordionSummary
              expandIcon={
                expanded === `panel-${featureIndex}` ? (
                  <div className="bg-[#152329] text-white w-[80px] h-[70px] flex justify-center items-center rounded-lg">
                    <Remove />
                  </div>
                ) : (
                  <div className="bg-[#152329] text-white w-[80px] h-[70px] flex justify-center items-center rounded-lg">
                    <Add />
                  </div>
                )
              }
              aria-controls={`panel-${featureIndex}-content`}
              id={`panel-${featureIndex}-header`}
              className="border-b border-[#E0E0E0] p-4 !pr-0 !rounded-xl"
              style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}
            >
              <span className="text-xl font-semibold text-[#02347D]">{feature.name}</span>
            </AccordionSummary>
            <AccordionDetails>
              {/* Feature Table for Each Company */}
              <Table sx={{ borderCollapse: 'separate', borderSpacing: '15px' }}>
                <TableHead>
                  <TableRow>
                    <TableCell className="bg-[#FDEEFF] text-[#4479CE] !font-bold p-4 !font-sarabun">Header</TableCell>
                    {selectedCountry.companies.map((company: Company, companyIndex: number) => (
                      <TableCell key={companyIndex} className="bg-[#FDEEFF] text-[#4479CE] !font-bold p-4 !font-sarabun" align="center">
                        {company.name}
                      </TableCell>
                    ))}
                  </TableRow>
                </TableHead>
                <TableBody>
                  {feature.tableContent.map((row, rowIndex) => (
                    <TableRow key={rowIndex}>
                      <TableCell style={{ backgroundColor: '#FDEEFF', color: '#4479CE', fontWeight: 'bold', padding: '1rem' }} className="p-4 !font-sarabun">
                        {row.headerName || feature.name}
                      </TableCell>
                      {selectedCountry.companies.map((company: Company, companyIndex: number) => (
                        <TableCell
                          key={companyIndex}
                          style={{
                            backgroundColor: companyIndex % 2 === 0 ? '#F7FAFF' : '#FDEEFF',
                            color: companyIndex % 2 === 0 ? '#DA00FF' : '#4479CE',
                            padding: '16px',
                          }}
                          className="text-sm !font-sarabun"
                        >
                          {company.content[featureIndex].tableContent[rowIndex].context}
                        </TableCell>
                      ))}
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </AccordionDetails>
          </Accordion>
        ))}
      </div>
    </div>
  );
};

export default InsuranceComparisonTable;
