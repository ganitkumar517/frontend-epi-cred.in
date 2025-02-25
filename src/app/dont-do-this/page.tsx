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
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import TuneIcon from '@mui/icons-material/Tune';

const Page = () => {
  const [getAllServicesApplication, { isLoading: servicesLoading }] = useLazyGetAllServicesApplicationQuery();
  const [getAllContactForm, { isLoading: contactFormLoading }] = useLazyGetAllContactFormQuery();
  const [getAllLoanApplication, { isLoading: loanApplicationLoading }] = useLazyGetAllLoanApplicationQuery();
  const [downloadFilename, setDownloadFilename] = useState<string>('');
  const [tableData, setTableData] = useState<any[]>([]);
  const [headers, setHeaders] = useState<string[]>([]);
  const searchParams = useSearchParams();
  const id = searchParams.get('id')
  const [isOpen, setIsOpen] = useState(false);
  const [dateFrom, setDateFrom] = useState(null);
  const [dateTo, setDateTo] = useState(null);
  const [amountFrom, setAmountFrom] = useState("");
  const [amountTo, setAmountTo] = useState("");
  const [order, setOrder] = useState("");
  const [lender, setLender] = useState("");
  const [status, setStatus] = useState("");
  const [loanType, setLoanType] = useState("");
  const [country, setCountry] = useState("");

  const togglePopup = () => setIsOpen(!isOpen);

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

  const amountOptions = ["5L", "10L", "15L", "20L", "30L", "50L", "75L", "1Cr+"];

  const renderTableHeaders = () =>
    headers.map((header, index) => (
      <TableCell key={index} style={{ fontWeight: 'bold' , color: '#B5B7C0' }}>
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
      <div className='px-28'>

      <div className="flex justify-between   ">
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
        <button
          className="shin bg-custom-effect p-2  rounded-10 mt-16 mr-8 text-white font-bold   hover:scale-105 transition-custom"
        >
          {loanApplicationLoading ? 'loading...' : 'View Check loan Eligibility'}
        </button>
      </div>
      </div>
<div className='mt-8 px-6 '>
      <div className="border border-[#DFE2E6]  p-6 rounded-3xl">
        {tableData.length > 0 && (
          <>
          <div className='flex justify-between'>
            <div className='flex items-start gap-2'>
              <p className='text-3xl font-semibold'>All Students</p>
            <Button
             
              color="secondary"
              onClick={() => downloadExcel(tableData, downloadFilename)}
              className=""
            >
              Download Excel
            </Button>
            </div>
            <div className='flex gap-3'>
            <form>   
    <label  className="mb-2 text-sm font-medium text-gray-900 sr-only dark:text-white">Search</label>
    <div className="relative">
        <div className="absolute inset-y-0 start-0 flex items-center ps-2 pointer-events-none">
            <svg className="w-4 h-4 text-gray-500 dark:text-gray-400" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 20 20">
                <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m19 19-4-4m0-7A7 7 0 1 1 1 8a7 7 0 0 1 14 0Z"/>
            </svg>
        </div>
        <input type="search" id="search" className="block w-full px-7 py-2  text-sm text-gray-900 border border-[#4479CE] bg-[#F9FBFF] rounded-lg" placeholder="Search" required />
       
    </div>
</form>
<button
 onClick={togglePopup}
            className="border border-[#4479CE] bg-[#F9FBFF] rounded-lg py-1 w-[160px] sm:w-[180px]   "
          >
            <div className="text-gray-400 flex justify-between">Filter <TuneIcon/></div>
          </button>
          {isOpen && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
          <div className="bg-white rounded-lg p-6 w-[400px] sm:w-[500px] shadow-lg">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold">Filters</h3>
              <button onClick={togglePopup} className="text-gray-500 text-lg">✖</button>
            </div>

            {/* Date Range */}
            <div className="mb-4">
              <label className="block text-gray-600">By Date</label>
              <div className="flex space-x-2">
                <DatePicker
                  selected={dateFrom}
                  onChange={(date) => setDateFrom(date)}
                  placeholderText="From"
                  className="border p-2 rounded w-1/2"
                />
                <DatePicker
                  selected={dateTo}
                  onChange={(date) => setDateTo(date)}
                  placeholderText="To"
                  className="border p-2 rounded w-1/2"
                />
              </div>
            </div>

            {/* Amount Range */}
            <div className="flex flex-col mb-4">
          <label className="text-gray-600 mb-1">By Amount</label>
          <div className="flex space-x-2">
            <select className="border p-2 rounded w-1/2" value={amountFrom} onChange={(e) => setAmountFrom(e.target.value)}>
              <option value="">From</option>
              {amountOptions.map((amt) => (
                <option key={amt} value={amt}>{amt}</option>
              ))}
            </select>
            <select className="border p-2 rounded w-1/2" value={amountTo} onChange={(e) => setAmountTo(e.target.value)}>
              <option value="">To</option>
              {amountOptions.map((amt) => (
                <option key={amt} value={amt}>{amt}</option>
              ))}
            </select>
          </div>
        </div>

            {/* Order Selection */}
            <div className="mb-4">
              <label className="block text-gray-600">By Order</label>
              <select
                className="w-full border p-2 rounded"
                value={order}
                onChange={(e) => setOrder(e.target.value)}
              >
                <option value="">Select Order</option>
                <option value="low-high">Low to High</option>
                <option value="high-low">High to Low</option>
              </select>
            </div>

            {/* Lender Selection */}
            <div className="mb-4">
              <label className="block text-gray-600">By Lender</label>
              <select
                className="w-full border p-2 rounded"
                value={lender}
                onChange={(e) => setLender(e.target.value)}
              >
                <option value="">Select Lender</option>
                {[
                  "Avanse",
                  "Incred",
                  "Credila",
                  "SBI",
                  "Auxilo",
                  "Leap Finance",
                  "ICICI Bank",
                  "Bank of Baroda",
                  "Prodigy Finance",
                  "Axis Bank",
                  "Punjab National Bank",
                  "IDFC",
                  "Tata Capital",
                  "Union Bank",
                  "Propelld",
                  "Others",
                ].map((lend) => (
                  <option key={lend} value={lend}>
                    {lend}
                  </option>
                ))}
              </select>
            </div>

            {/* Status Selection */}
            <div className="mb-4">
              <label className="block text-gray-600">By Status</label>
              <select
                className="w-full border p-2 rounded"
                value={status}
                onChange={(e) => setStatus(e.target.value)}
              >
                <option value="">Select Status</option>
                {["Application filed", "Amount Disbursed", "Rejected"].map((stat) => (
                  <option key={stat} value={stat}>
                    {stat}
                  </option>
                ))}
              </select>
            </div>

            {/* Loan Type Selection */}
            <div className="mb-4">
              <label className="block text-gray-600">By Loan Type</label>
              <select
                className="w-full border p-2 rounded"
                value={loanType}
                onChange={(e) => setLoanType(e.target.value)}
              >
                <option value="">Select Type</option>
                {["Secured Loan", "Unsecured Loan", "Without coapplicant & without collateral"].map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
            </div>

            {/* Country Selection */}
            <div className="mb-4">
              <label className="block text-gray-600">By Country</label>
              <select
                className="w-full border p-2 rounded"
                value={country}
                onChange={(e) => setCountry(e.target.value)}
              >
                <option value="">Select Country</option>
                {["USA", "Canada", "UK", "Australia", "Ireland", "Germany", "France", "Japan", "Other"].map((cntry) => (
                  <option key={cntry} value={cntry}>
                    {cntry}
                  </option>
                ))}
              </select>
            </div>

            {/* Buttons */}
            <div className="flex justify-between mt-4">
              <button onClick={togglePopup} className="border border-gray-400 px-4 py-2 rounded text-gray-600">
                Discard
              </button>
              <button className="bg-gradient-to-r from-purple-500 to-blue-500 px-4 py-2 rounded text-white">
                Apply Filters
              </button>
            </div>
          </div>
        </div>
      )}


            </div>

          </div>
          <div className='mt-6'>

            <TableContainer component={Paper}>
              <Table>
                <TableHead>
                  <TableRow>{renderTableHeaders()}</TableRow>
                </TableHead>
                <TableBody>{renderTableData()}</TableBody>
              </Table>
            </TableContainer>
          </div>
          </>
        )}
      </div>

</div>
    </Nav>
  );
};

export default Page;
