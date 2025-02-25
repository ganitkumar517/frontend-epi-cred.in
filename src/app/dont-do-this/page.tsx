'use client';

import Nav from '@/components/common/Nav';
import {
  useLazyGetAllContactFormQuery,
  useLazyGetAllLoanApplicationQuery,
  useLazyGetAllServicesApplicationQuery,
} from '@/store/api/homeApi';
import React, { useEffect, useState } from 'react';
import * as XLSX from 'xlsx';
import {
  CircularProgress,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Button,
} from '@mui/material';
import { useSearchParams } from 'next/navigation';
import NotFound from '../not-found';

const Page = () => {
  const [getAllServicesApplication, { isLoading: servicesLoading }] = useLazyGetAllServicesApplicationQuery();
  const [getAllContactForm, { isLoading: contactFormLoading }] = useLazyGetAllContactFormQuery();
  const [getAllLoanApplication, { isLoading: loanApplicationLoading }] = useLazyGetAllLoanApplicationQuery();
  const [downloadFilename, setDownloadFilename] = useState<string>('');
  const [tableData, setTableData] = useState<any[]>([]);
  const [headers, setHeaders] = useState<string[]>([]);
  const searchParams = useSearchParams();
  const id = searchParams.get('id')

  const flattenObject = (obj: any, parentKey = '', separator = '.') => {
    const flattened: any = {};
    for (let key in obj) {
      if (obj.hasOwnProperty(key)) {
        const newKey = parentKey ? `${parentKey}${separator}${key}` : key;
        if (typeof obj[key] === 'object' && obj[key] !== null) {
          Object.assign(flattened, flattenObject(obj[key], newKey, separator));
        } else {
          flattened[newKey] = obj[key];
        }
      }
    }
    return flattened;
  };

  const downloadExcel = (data: any, filename: string) => {
    const worksheet = XLSX.utils.json_to_sheet(data);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Sheet1');
    XLSX.writeFile(workbook, `${filename}.xlsx`);
  };

  const handleFetchAndView = async (fetchFunction: any, filename: string) => {
    setDownloadFilename(filename);
    const { data } = await fetchFunction({});
    if (data) {
      const filteredData = data.map((item: any) => ({
        name: item.name,
        email: item.email,
        profilePicUrl: item.profilePicUrl,
        phoneNumber: item.phoneNumber,
        active: item.active,
        role: item.role,
        isPhoneverified: item.isPhoneverified,
        isEmailverified: item.isEmailverified,
        createdAt: item.createdAt,
        updatedAt: item.updatedAt,
        "loanDetails._id": item.loanDetails?._id,
        "loanDetails.user": item.loanDetails?.user,
        "loanDetails.loanAmount": item.loanDetails?.loanAmount,
        "loanDetails.loanType": item.loanDetails?.loanType,
        "loanDetails.applicationStatus": item.loanDetails?.applicationStatus,
        "loanDetails.createdAt": item.loanDetails?.createdAt,
        "loanDetails.updatedAt": item.loanDetails?.updatedAt,
        collateralData: item.collateralData,
        nonCollateralData: item.nonCollateralData,
        "acadmicDetails._id": item.acadmicDetails?._id,
        "acadmicDetails.admissionStatus": item.acadmicDetails?.admissionStatus,
        "acadmicDetails.university": item.acadmicDetails?.university,
        "acadmicDetails.courseType": item.acadmicDetails?.courseType,
        "acadmicDetails.courseName": item.acadmicDetails?.courseName,
        "acadmicDetails.courseDuration": item.acadmicDetails?.courseDuration,
        "acadmicDetails.languageExam": item.acadmicDetails?.languageExam,
        "acadmicDetails.aptitudeExam": item.acadmicDetails?.aptitudeExam,
        "acadmicDetails.previousDegreeName": item.acadmicDetails?.previousDegreeName,
        "acadmicDetails.previousDegreeMarks": item.acadmicDetails?.previousDegreeMarks,
      }));
      setTableData(filteredData);
      console.log(filteredData, 'this is data');
      setHeaders(Object.keys(filteredData[0] || {}));
    }
  };

  const renderTableHeaders = () =>
    headers.map((header, index) => (
      <TableCell key={index} style={{ fontWeight: 'bold' }}>
        {header}
      </TableCell>
    ));

  const renderTableData = () =>
    tableData.map((row, rowIndex) => (
      <TableRow key={rowIndex}>
        {headers.map((header) => (
          <TableCell key={header}>
            {typeof row[header] === 'object' && row[header] !== null
              ? JSON.stringify(row[header]) // Handle nested objects
              : row[header]}
          </TableCell>
        ))}
      </TableRow>
    ));

  if (id !== 'why-not' || !id) {
    return <NotFound />;
  }
  return (
    <Nav>
      <div className="flex justify-between px-8 pt-20">
        <button
          className="shin bg-custom-effect p-2  rounded-10 mt-16 mr-8 text-white font-bold   hover:scale-105 transition-custom"
          onClick={() => handleFetchAndView(getAllServicesApplication, 'Services')}
          disabled={servicesLoading}
        >
          {servicesLoading ? 'loading...' : 'View All Services Applications'}
        </button>
        <button
          className="shin bg-custom-effect p-2  rounded-10 mt-16 mr-8 text-white font-bold   hover:scale-105 transition-custom"
          onClick={() => handleFetchAndView(getAllContactForm, 'ContactForm')}
          disabled={contactFormLoading}
        >
          {contactFormLoading ? 'loading...' : 'View All Contact Form'}
        </button>
        <button
          className="shin bg-custom-effect p-2  rounded-10 mt-16 mr-8 text-white font-bold   hover:scale-105 transition-custom"
          onClick={() => handleFetchAndView(getAllLoanApplication, 'LoanApplications')}
          disabled={loanApplicationLoading}
        >
          {loanApplicationLoading ? 'loading...' : 'View All Loan Applications'}
        </button>
      </div>

      <div className="mt-8 px-8">
        {tableData.length > 0 && (
          <>
            <Button
              variant="outlined"
              color="secondary"
              onClick={() => downloadExcel(tableData, downloadFilename)}
              className="!mb-6"
            >
              Download Excel
            </Button>
            <TableContainer component={Paper}>
              <Table>
                <TableHead>
                  <TableRow>{renderTableHeaders()}</TableRow>
                </TableHead>
                <TableBody>{renderTableData()}</TableBody>
              </Table>
            </TableContainer>
          </>
        )}
      </div>
    </Nav>
  );
};

export default Page;
