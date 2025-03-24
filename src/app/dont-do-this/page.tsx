'use client';

import Nav from '@/components/common/Nav';
import {
  useEditContactMutation,
  useEditLoanApplicationMutation,
  useEditServiceMutation,
  useLazyGetAllContactFormQuery,
  useLazyGetAllLoanApplicationQuery,
  useLazyGetAllServicesApplicationQuery,
  useLazyGetAllUnverifiedContactFormQuery,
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
import { useLazyGetCheckLoanEligibilityDataQuery, useLazyGetToolContactFormDataQuery } from '@/store/api/toolsApi';
import dayjs from 'dayjs';
import isSameOrAfter from 'dayjs/plugin/isSameOrAfter';
import isSameOrBefore from 'dayjs/plugin/isSameOrBefore';
import toast from 'react-hot-toast';

// Extend dayjs with the plugins
dayjs.extend(isSameOrAfter);
dayjs.extend(isSameOrBefore);

const formatPhoneNumber = (phone: string | number | undefined): string => {
  if (!phone) return '';

  // Convert to string and remove any non-digit characters
  const cleaned = phone.toString().replace(/\D/g, '');

  // If the number is 12 digits (with country code like +91), remove the first 2 digits
  if (cleaned.length === 12 && cleaned.startsWith('91')) {
    return cleaned.slice(2); // Remove +91, keep the last 10 digits
  }

  // If the number is already 10 digits, return as-is
  if (cleaned.length === 10) {
    return cleaned;
  }

  // If the number is less than 10 digits or invalid, return as-is
  return cleaned;
};

const formatColumnHeader = (header: string): string => {
  // Remove special characters and split by dots
  const parts = header.replace(/['"]/g, '').split('.');
  const lastPart = parts[parts.length - 1];

  // Convert camelCase to Title Case with spaces
  const formatted = lastPart
    .replace(/([A-Z])/g, ' $1')
    .replace(/^./, (str) => str.toUpperCase());

  // Special cases for common abbreviations
  return formatted
    .replace('Id', 'ID')
    .replace('Url', 'URL')
    .replace('Pg', 'PG')
    .replace('Ug', 'UG');
};

const Page = async () => {
  const [getAllServicesApplication, { isLoading: servicesLoading }] = useLazyGetAllServicesApplicationQuery();
  const [getAllContactForm, { isLoading: contactFormLoading }] = useLazyGetAllContactFormQuery();
  const [getAllUnVerifiedContactForm, { isLoading: unverifiedContactFormLoading }] = useLazyGetAllUnverifiedContactFormQuery();
  const [getAllLoanEligibility, { isLoading: eligibilityFormLoading }] = useLazyGetCheckLoanEligibilityDataQuery();
  const [getAllToolContactForm, { isLoading: ToolFormloading }] = useLazyGetToolContactFormDataQuery();
  const [getAllLoanApplication, { isLoading: loanApplicationLoading }] = useLazyGetAllLoanApplicationQuery();
  const [downloadFilename, setDownloadFilename] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<string>('');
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
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [applyFilters, setApplyFilters] = useState(false);

  const [editContactForm, { isLoading: editContactLoading }] = useEditContactMutation();
  const [editServiceForm, { isLoading: editServiceLoading }] = useEditServiceMutation();
  const [editLoanApplicationForm, { isLoading: editLoanApplicationLoading }] = useEditLoanApplicationMutation();


  const togglePopup = () => setIsOpen(!isOpen);

  const resetFilters = () => {
    setDateFrom(null);
    setDateTo(null);
    setAmountFrom("");
    setAmountTo("");
    setOrder("");
    setLender("");
    setStatus("");
    setLoanType("");
    setCountry("");
  };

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

  const handleFetchAndViewServices = async () => {
    setDownloadFilename('Services');
    setSelectedCategory('Applied Services');

    const { data } = await getAllServicesApplication({});

    if (data) {
      const groupedData: Record<string, any> = {};

      data.forEach((item: { name: any; number: any; email: any; _id: any; service: any; createdAt: string | number | dayjs.Dayjs | Date | null | undefined; updatedAt: string | number | dayjs.Dayjs | Date | null | undefined; lenders: any; loanAmount: any; status: any; country: any; loanType: any; }) => {
        const key = `${item.name}-${item.number}-${item.email}`;

        if (!groupedData[key]) {
          groupedData[key] = {
            _id: item._id,
            name: item.name,
            'Phone Number': formatPhoneNumber(item.number),
            email: item.email,
            service: item.service ? [item.service] : [],
            createdAt: dayjs(item.createdAt).format('DD/MM/YYYY'),
            updatedAt: dayjs(item.updatedAt).format('DD/MM/YYYY'),
            lenders: item.lenders || '',
            loanAmount: item.loanAmount || '',
            status: item.status || '',
            country: item.country || '',
            loanType: item.loanType || ''
          };
        } else {
          // Append only unique services
          if (item.service && !groupedData[key].service.includes(item.service)) {
            groupedData[key].service.push(item.service);
          }
        }
      });

      // ✅ Convert arrays to comma-separated strings for table display
      const filteredData = Object.values(groupedData).map((item: any) => ({
        ...item,
        service: item.service.join(", "),
      }));

      setTableData(filteredData);
      setHeaders(Object.keys(filteredData[0] || {}));
    }
  };


  const handleFetchToolContactForm = async () => {
    setDownloadFilename('ToolContactForm');
    setSelectedCategory('Applied Tool Contact Form');

    const { data } = await getAllToolContactForm({});

    if (data) {
      const groupedData: Record<string, any> = {};

      data.forEach((item: { name: any; number: any; email: any; _id: any; leadBySource: any; createdAt: string | number | Date | dayjs.Dayjs | null | undefined; updatedAt: string | number | Date | dayjs.Dayjs | null | undefined; }) => {
        const key = `${item.name}-${item.number}-${item.email}`;

        if (!groupedData[key]) {
          groupedData[key] = {
            _id: item._id,
            name: item.name,
            'phone Number': formatPhoneNumber(item.number),
            email: item.email,
            leadBySource: item.leadBySource ? [item.leadBySource] : [],
            createdAt: dayjs(item.createdAt).format('DD/MM/YYYY'),
            updatedAt: dayjs(item.updatedAt).format('DD/MM/YYYY'),
          };
        } else {
          // Append only unique lead sources
          if (item.leadBySource && !groupedData[key].leadBySource.includes(item.leadBySource)) {
            groupedData[key].leadBySource.push(item.leadBySource);
          }
        }
      });

      // ✅ Convert arrays to comma-separated strings for table display
      const filteredData = Object.values(groupedData).map((item: any) => ({
        ...item,
        leadBySource: item.leadBySource.join(", "),
      }));

      setTableData(filteredData);
      setHeaders(Object.keys(filteredData[0] || {}));
    }
  };

  const handleFetchAndViewContactForm = async () => {
    setDownloadFilename('ContactForm');
    setSelectedCategory('Applied Contact Form');

    const { data } = await getAllContactForm({});

    if (data) {
      const groupedData: Record<string, any> = {}; // ✅ Fix TypeScript error

      data.forEach((item: { name: any; number: any; email: any; _id: any; targetCountry: any; price: any; leadBySource: any; onClickName: any; createdAt: string | number | dayjs.Dayjs | Date | null | undefined; updatedAt: string | number | dayjs.Dayjs | Date | null | undefined; loanAmount: any; lenders: any; status: any; loanType: any; }) => {
        const key = `${item.name}-${item.number}-${item.email}`;

        if (!groupedData[key]) {
          groupedData[key] = {
            _id: item._id,
            name: item.name,
            'Phone Number': formatPhoneNumber(item.number),
            email: item.email,
            targetCountry: item.targetCountry ? [item.targetCountry] : [],
            price: item.price ? [item.price] : [],
            leadBySource: item.leadBySource ? [item.leadBySource] : [],
            whereClicked: item.onClickName ? [item.onClickName] : [],
            createdAt: dayjs(item.createdAt).format('DD/MM/YYYY'),
            updatedAt: dayjs(item.updatedAt).format('DD/MM/YYYY'),
            loanAmount: item.loanAmount || '',
            lenders: item.lenders || '',
            status: item.status || '',
            loanType: item.loanType || ''
          };
        } else {
          if (item.targetCountry && !groupedData[key].targetCountry.includes(item.targetCountry)) {
            groupedData[key].targetCountry.push(item.targetCountry);
          }
          if (item.price && !groupedData[key].price.includes(item.price)) {
            groupedData[key].price.push(item.price);
          }
          if (item.leadBySource && !groupedData[key].leadBySource.includes(item.leadBySource)) {
            groupedData[key].leadBySource.push(item.leadBySource);
          }
          if (item.onClickName && !groupedData[key].whereClicked.includes(item.onClickName)) {
            groupedData[key].whereClicked.push(item.onClickName);
          }
        }
      });

      // ✅ Convert arrays to comma-separated strings for table display
      const filteredData = Object.values(groupedData).map((item: any) => ({
        ...item,
        targetCountry: item.targetCountry.join(", "),
        price: item.price.join(", "),
        leadBySource: item.leadBySource.join(", "),
        whereClicked: item.whereClicked.join(", "),
      }));

      setTableData(filteredData);
      setHeaders(Object.keys(filteredData[0] || {}));
    }
  };

  const handleFetchAndViewUnVerifyContactForm = async () => {
    setDownloadFilename('unverifiedContactForm');
    setSelectedCategory('Applied unVerified Contact Form');

    const { data } = await getAllUnVerifiedContactForm({});

    if (data) {
      const groupedData: Record<string, any> = {}; // ✅ Fix TypeScript error

      data.forEach((item: { name: any; number: any; email: any; _id: any; targetCountry: any; price: any; leadBySource: any; onClickName: any; createdAt: string | number | dayjs.Dayjs | Date | null | undefined; updatedAt: string | number | dayjs.Dayjs | Date | null | undefined; loanAmount: any; lenders: any; status: any; loanType: any; verified: any; }) => {
        const key = `${item.name}-${item.number}-${item.email}`;

        if (!groupedData[key]) {
          groupedData[key] = {
            _id: item._id,
            'Phone Verified': item.verified || '',
            name: item.name,
            'Phone Number': formatPhoneNumber(item.number),
            email: item.email,
            targetCountry: item.targetCountry ? [item.targetCountry] : [],
            price: item.price ? [item.price] : [],
            leadBySource: item.leadBySource ? [item.leadBySource] : [],
            whereClicked: item.onClickName ? [item.onClickName] : [],
            createdAt: dayjs(item.createdAt).format('DD/MM/YYYY'),
            updatedAt: dayjs(item.updatedAt).format('DD/MM/YYYY'),
            // loanAmount: item.loanAmount || '',
            // lenders: item.lenders || '',
            // status: item.status || '',
            // loanType: item.loanType || ''
          };
        } else {
          if (item.targetCountry && !groupedData[key].targetCountry.includes(item.targetCountry)) {
            groupedData[key].targetCountry.push(item.targetCountry);
          }
          if (item.price && !groupedData[key].price.includes(item.price)) {
            groupedData[key].price.push(item.price);
          }
          if (item.leadBySource && !groupedData[key].leadBySource.includes(item.leadBySource)) {
            groupedData[key].leadBySource.push(item.leadBySource);
          }
          if (item.onClickName && !groupedData[key].whereClicked.includes(item.onClickName)) {
            groupedData[key].whereClicked.push(item.onClickName);
          }
        }
      });

      // ✅ Convert arrays to comma-separated strings for table display
      const filteredData = Object.values(groupedData).map((item: any) => ({
        ...item,
        targetCountry: item.targetCountry.join(", "),
        price: item.price.join(", "),
        leadBySource: item.leadBySource.join(", "),
        whereClicked: item.whereClicked.join(", "),
      }));

      setTableData(filteredData);
      setHeaders(Object.keys(filteredData[0] || {}));
    }
  };


  const handleFetchAndViewLoanApplications = async () => {
    setDownloadFilename('LoanApplications');
    setSelectedCategory('Applied Loan Application')

    const { data } = await getAllLoanApplication({});
    if (data) {
      const filteredData = data.map((item: any) => ({
        name: item.name,
        email: item.email,
        profilePicUrl: item.profilePicUrl,
        'Phone Number': formatPhoneNumber(item.phoneNumber),
        active: item.active,
        role: item.role,
        isPhoneverified: item.isPhoneverified,
        isEmailverified: item.isEmailverified,
        createdAt: dayjs(item.createdAt).format('DD/MM/YYYY'),
        updatedAt: dayjs(item.updatedAt).format('DD/MM/YYYY'),
        "loanDetails._id": item.loanDetails?._id,
        "loanDetails.user": item.loanDetails?.user,
        "loanDetails.loanAmount": item.loanDetails?.loanAmount,
        "loanDetails.loanType": item.loanDetails?.loanType,
        "loanDetails.createdAt": dayjs(item.loanDetails?.createdAt).format('DD/MM/YYYY'),
        "loanDetails.updatedAt": dayjs(item.loanDetails?.updatedAt).format('DD/MM/YYYY'),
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
        "status": item.loanDetails?.applicationStatus,
        "lenders": item.loanDetails?.lenders || '',
        "country": item.loanDetails?.country || '',
      }));
      setTableData(filteredData);
      setHeaders(Object.keys(filteredData[0] || {}));
    }
  };

  const handleFetchAndViewEligibility = async () => {
    setDownloadFilename('CheckLoanEligibility');
    setSelectedCategory('Applied Check-loan-eligibility-tool')

    const { data } = await getAllLoanEligibility({});
    if (data) {
      const filteredData = data.map((item: any) => ({
        _id: item._id,
        name: item.name,
        email: item.email,
        'Phone Number': formatPhoneNumber(item.mobileNumber),
        countryCode: item.countryCode,
        agreeTerms: item.agreeTerms,
        selectedCountry: item.country,
        course: item.course,
        intake: item.intake,
        university: item.university,
        admissionStatus: item.admissionStatus,
        tenthMarks: item.tenthMarks,
        twelfthMarks: item.twelfthMarks,
        ugMarks: item.ugMarks,
        pgMarks: item.pgMarks,
        Amount: item.loanAmount,
        loanTypes: item.loanType,
        loanTenure: item.loanTenure,
        coApplicantIncome: item.coApplicantIncome,
        collateralType: item.collateralType,
        collateralValue: item.collateralValue,
        score: item.score,
        eligibility: item.eligibility,
        createdAt: dayjs(item.createdAt).format('DD/MM/YYYY'),
        updatedAt: dayjs(item.updatedAt).format('DD/MM/YYYY'),
      }));
      setTableData(filteredData);
      setHeaders(Object.keys(filteredData[0] || {}));
    }
  };

  const amountOptions = ["5L", "10L", "15L", "20L", "30L", "50L", "75L", "1Cr+"];

  const renderTableHeaders = () =>
    headers.map((header, index) => (
      <TableCell key={index} style={{ fontWeight: 'bold', color: '#B5B7C0' }}>
        {formatColumnHeader(header)}
      </TableCell>
    ));

  const handleFieldChange = (id: string, field: string, value: any) => {
    // Implement your logic here
    if (selectedCategory === 'Applied Services') {
      editServiceForm({ serviceId: id, key: field, value }).then((res: any) => {
        handleFetchAndViewServices()
        toast.success(res.data.message, {
          style: {
            marginTop: "80px",
          },
        })
      }
      ).catch((err: any) =>
        toast.error('Failed to update service form application', {
          style: {
            marginTop: "80px",
          },
        })
      )
    }
    else if (selectedCategory === 'Applied Contact Form') {
      editContactForm({ formId: id, key: field, value }).then((res: any) => {
        handleFetchAndViewContactForm()
        toast.success(res.data.message, {
          style: {
            marginTop: "80px",
          },
        })
      }
      ).catch((err: any) =>
        toast.error('Failed to update contact form application', {
          style: {
            marginTop: "80px",
          },
        })
      )

    }
    else if (selectedCategory === 'Applied Loan Application') {
      editLoanApplicationForm({ submittedLoanId: id, key: field, value }).then((res: any) => {
        handleFetchAndViewLoanApplications()
        toast.success(res.data.message, {
          style: {
            marginTop: "80px",
          },
        })
      }
      ).catch((err) => {
        toast.error('Failed to update loan application', {
          style: {
            marginTop: "80px",
          },
        })
      })

    }
    console.log(`${field} changed to ${value}`);
  };
  const parseLoanAmount = (amount: string | number): number => {
    if (!amount) return 0;

    // Convert amount to string explicitly
    const amountStr = typeof amount === "number" ? amount.toString() : amount;

    // Handle different parsing logic based on selectedCategory
    if (selectedCategory !== "Applied Check-loan-eligibility-tool") {
      const cleanedValue = amountStr.replace("L", "").replace("Cr+", "100");
      return parseFloat(cleanedValue) * (amountStr.includes("Cr+") ? 100 : 1); // Convert Cr to Lakhs
    } else {
      return parseFloat(amountStr) / 100000; // Convert to Lakhs for eligibility tool
    }
  };

  const renderTableData = () =>
    tableData
      .filter((row) => {
        const matchesSearchTerm =
          (row.name?.toLowerCase() || "").includes(searchTerm.toLowerCase()) ||
          (row.email?.toLowerCase() || "").includes(searchTerm.toLowerCase()) ||
          (row.number || "").includes(searchTerm);
        return matchesSearchTerm;
      })
      .filter((row) => {

        const createdAt = dayjs(row.createdAt, "DD/MM/YYYY");
        const isWithinDateRange =
          (!dateFrom || createdAt.isSameOrAfter(dayjs(dateFrom).startOf('day'))) &&
          (!dateTo || createdAt.isSameOrBefore(dayjs(dateTo).endOf('day')));

        const amount = parseLoanAmount(
          selectedCategory === "Applied Loan Application"
            ? ""
            : selectedCategory === "Applied Check-loan-eligibility-tool" ? (row.Amount) || "" : row.loanAmount || ""
        );

        const fromAmount = amountFrom ? parseLoanAmount(amountFrom) : null;
        const toAmount = amountTo ? parseLoanAmount(amountTo) : null;
        const isWithinAmountRange =
          (!fromAmount || amount >= fromAmount) && (!toAmount || amount <= toAmount);

        const rowLender =
          selectedCategory === "Applied Loan Application" ? row.lenders : row.lenders || "";
        const matchesLender = !lender || rowLender === lender;

        const rowStatus =
          selectedCategory === "Applied Loan Application" ? row.status : row.status || "";
        const matchesStatus = !status || rowStatus === status;

        const rowLoanType =
          selectedCategory === "Applied Loan Application"
            ? row["loanDetails.loanType"] || ""
            : row.loanType || "";
        const matchesLoanType = !loanType || rowLoanType === loanType;

        const rowCountry =
          selectedCategory === "Applied Contact Form" ? row.targetCountry : row.country || "";
        const matchesCountry = !country || rowCountry === country;

        return (
          isWithinDateRange &&
          isWithinAmountRange &&
          matchesLender &&
          matchesStatus &&
          matchesLoanType &&
          matchesCountry
        );
      })
      .sort((a, b) => {
        if (!order) return 0;
        const aAmount = parseLoanAmount(
          selectedCategory === "Applied Loan Application"
            ? a["loanDetails.loanAmount"] || ""
            : a.loanAmount || ""
        );
        const bAmount = parseLoanAmount(
          selectedCategory === "Applied Loan Application"
            ? b["loanDetails.loanAmount"] || ""
            : b.loanAmount || ""
        );
        return order === "low-high" ? aAmount - bAmount : bAmount - aAmount;
      }).reverse()
      .map((row, rowIndex) => (
        <TableRow key={rowIndex}>
          {headers.map((header) => (
            <TableCell key={header}>
              {header === 'lenders' ? (
                <select value={row.lenders} className='border border-black p-2 rounded-lg bg-neutral-100' onChange={(e) => {
                  selectedCategory !== 'Applied Loan Application' ?
                    handleFieldChange(row._id, 'lenders', e.target.value) :
                    handleFieldChange(row['loanDetails._id'], 'lenders', e.target.value)
                }}>
                  <option value="" disabled>Select Lender</option>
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
                  ].map((lender) => (
                    <option key={lender} value={lender}>
                      {lender}
                    </option>
                  ))}
                </select>
              ) : header === 'status' ? (
                <select value={row.status} className='border border-black p-2 rounded-lg bg-neutral-100' onChange={(e) => {
                  selectedCategory !== 'Applied Loan Application' ?
                    handleFieldChange(row._id, 'status', e.target.value) :
                    handleFieldChange(row['loanDetails._id'], 'applicationStatus', e.target.value)
                }}>
                  <option value="" disabled>Select Status</option>
                  <option value="submitted">submitted</option>
                  <option value="Application filed">Application filed</option>
                  <option value="Amount Disbursed">Amount Disbursed</option>
                  <option value="Rejected">Rejected</option>
                  {/* Add status options here */}
                </select>
              ) : header === 'country' ? (
                <select value={row.country} className='border border-black p-2 rounded-lg bg-neutral-100' onChange={(e) => {
                  selectedCategory !== 'Applied Loan Application' ?
                    handleFieldChange(row._id, 'country', e.target.value) :
                    handleFieldChange(row['loanDetails._id'], 'country', e.target.value)
                }}>
                  <option value="" disabled>Select Country</option>
                  {selectedCategory === "Applied Contact Form" ? (
                    ["United States", "Canada", "United Kingdom", "Australia", "Ireland", "Germany", "France", "Japan", "Other"].map((country) => (
                      <option key={country} value={country}>
                        {country}
                      </option>
                    ))
                  ) : (
                    ["USA", "Canada", "UK", "Australia", "Ireland", "Germany", "France", "Japan", "Other"].map((country) => (
                      <option key={country} value={country}>
                        {country}
                      </option>
                    ))
                  )}
                  {/* Add country options here */}
                </select>
              ) : header === 'loanType' ? (
                <select value={row.loanType} className='border border-black p-2 rounded-lg bg-neutral-100' onChange={(e) => {
                  selectedCategory !== 'Applied Loan Application' ?
                    handleFieldChange(row._id, 'loanType', e.target.value) :
                    handleFieldChange(row['loanDetails._id'], 'loanType', e.target.value)
                }}>
                  <option value="" disabled>Select Loan Type</option>
                  <option value="Secured Loan">Secured Loan</option>
                  <option value="Unsecured Loan">Unsecured Loan</option>
                  <option value="Without co-applicant & without collateral">Without co-applicant & without collateral</option>
                  {/* Add loan type options here */}
                </select>
              ) : header === 'loanAmount' ? (
                <select value={row.loanAmount} className='border border-black p-2 rounded-lg bg-neutral-100'
                  onChange={(e) => {
                    selectedCategory !== 'Applied Loan Application' ?
                      handleFieldChange(row._id, 'loanAmount', e.target.value) :
                      handleFieldChange(row['loanDetails._id'], 'loanAmount', e.target.value)
                  }}>
                  <option value="" disabled>Select Amount Range</option>
                  {amountOptions.map((amount) => (
                    <option key={amount} value={amount}>
                      {amount}
                    </option>
                  ))}
                </select>
              ) : (
                typeof row[header] === 'object' && row[header] !== null
                  ? JSON.stringify(row[header])
                  : row[header]
              )}
            </TableCell>
          ))
          }
        </TableRow >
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
            onClick={handleFetchAndViewServices}
            disabled={servicesLoading}
          >
            {servicesLoading ? 'loading...' : 'View All Services Applications'}
          </button>
          <button
            className="shin bg-custom-effect p-2  rounded-10 mt-16 mr-8 text-white font-bold   hover:scale-105 transition-custom"
            onClick={handleFetchAndViewContactForm}
            disabled={contactFormLoading}
          >
            {contactFormLoading ? 'loading...' : 'View All Contact Form'}
          </button>
          <button
            className="shin bg-custom-effect p-2  rounded-10 mt-16 mr-8 text-white font-bold   hover:scale-105 transition-custom"
            onClick={handleFetchAndViewLoanApplications}
            disabled={loanApplicationLoading}
          >
            {loanApplicationLoading ? 'loading...' : 'View All Loan Applications'}
          </button>
          <button
            className="shin bg-custom-effect p-2  rounded-10 mt-16 mr-8 text-white font-bold   hover:scale-105 transition-custom"
            onClick={handleFetchAndViewEligibility}
          >
            {eligibilityFormLoading ? 'loading...' : 'View Check loan Eligibility'}
          </button>
          <button
            className="bg-custom-effect p-2 rounded-10 mt-16 mr-8 text-white font-bold hover:scale-105 transition-custom"
            onClick={handleFetchToolContactForm}
            disabled={ToolFormloading}
          >
            {ToolFormloading ? 'Loading...' : 'View All Tool Contact Forms'}
          </button>
          <button
            className="shin bg-custom-effect p-2  rounded-10 mt-16 mr-8 text-white font-bold   hover:scale-105 transition-custom"
            onClick={handleFetchAndViewUnVerifyContactForm}
            disabled={unverifiedContactFormLoading}
          >
            {unverifiedContactFormLoading ? 'loading...' : 'View All Unverified Contact Form'}
          </button>
        </div>
      </div>
      <div className='mt-8 px-6 '>
        {selectedCategory ?
          <div className="border border-[#DFE2E6]  p-6 rounded-3xl">
            <p className='font-bold text-center py-10 text-3xl'>{selectedCategory}</p>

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
                      <label className="mb-2 text-sm font-medium text-gray-900 sr-only dark:text-white">Search</label>
                      <div className="relative">
                        <div className="absolute inset-y-0 start-0 flex items-center ps-2 pointer-events-none">
                          <svg className="w-4 h-4 text-gray-500 dark:text-gray-400" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 20 20">
                            <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m19 19-4-4m0-7A7 7 0 1 1 1 8a7 7 0 0 1 14 0Z" />
                          </svg>
                        </div>
                        <input
                          type="search"
                          id="search"
                          className="block w-full px-7 py-2 text-sm text-gray-900 border border-[#4479CE] bg-[#F9FBFF] rounded-lg"
                          placeholder="Search"
                          required
                          value={searchTerm}
                          onChange={(e) => setSearchTerm(e.target.value)}
                        />
                      </div>
                    </form>
                    <button
                      onClick={togglePopup}
                      className="border border-[#4479CE] bg-[#F9FBFF] rounded-lg py-1 w-[160px] sm:w-[180px]   "
                    >
                      <div className="text-gray-400 flex justify-between">Filter <TuneIcon /></div>
                    </button>
                    {isOpen && (
                      <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
                        <div className="bg-white rounded-lg p-6 w-[400px] sm:w-[500px] shadow-lg">
                          <div className="flex justify-between items-center mb-4">
                            <h3 className="text-lg font-semibold">Filters</h3>
                            <button onClick={togglePopup} className="text-gray-500 text-lg">✖</button>
                          </div>

                          {/* Date Range */}
                          {/* <div className="mb-4">
                            <label className="block text-gray-600">By Date</label>
                            <div className="flex space-x-2">
                              <DatePicker
                                selected={dateFrom}
                                onChange={(date: any) => setDateFrom(date)}
                                placeholderText="From"
                                className="border p-2 rounded w-1/2"
                              />
                              <DatePicker
                                selected={dateTo}
                                onChange={(date: any) => setDateTo(date)}
                                placeholderText="To"
                                className="border p-2 rounded w-1/2"
                              />
                            </div>
                          </div> */}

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
                              {selectedCategory === "Applied Contact Form" ? (
                                ["United States", "Canada", "United Kingdom", "Australia", "Ireland", "Germany", "France", "Japan", "Other"].map((country) => (
                                  <option key={country} value={country}>
                                    {country}
                                  </option>
                                ))
                              ) : (
                                ["USA", "Canada", "UK", "Australia", "Ireland", "Germany", "France", "Japan", "Other"].map((country) => (
                                  <option key={country} value={country}>
                                    {country}
                                  </option>
                                ))
                              )}
                            </select>
                          </div>

                          {/* Buttons */}
                          <div className="flex justify-between mt-4">
                            <button onClick={() => { togglePopup(); resetFilters(); }} className="border border-gray-400 px-4 py-2 rounded text-gray-600">
                              Discard Filter
                            </button>
                            <button onClick={() => {
                              togglePopup();
                              setApplyFilters(true);
                            }} className="bg-gradient-to-r from-purple-500 to-blue-500 px-4 py-2 rounded text-white">
                              See Filter Data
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
          : <></>}
      </div>
    </Nav>
  );
};

export default Page;
