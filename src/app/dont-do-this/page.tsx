'use client';

import Nav from '@/components/common/Nav';
import {
  useEditContactMutation,
  useEditLoanApplicationMutation,
  useEditServiceMutation,
  useLazyGetAllAdsFormQuery,
  useLazyGetAllBankContactFormQuery,
  useLazyGetAllContactFormQuery,
  useLazyGetAllLoanApplicationQuery,
  useLazyGetAllServicesApplicationQuery,
  useLazyGetAllUnverifiedAdsFormQuery,
  useLazyGetAllUnverifiedBankContactFormQuery,
  useLazyGetAllUnverifiedContactFormQuery,
} from '@/store/api/homeApi';
import React, { useState } from 'react';
import * as XLSX from 'xlsx';
import {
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
  const cleaned = phone.toString().replace(/\D/g, '');
  if (cleaned.length === 12 && cleaned.startsWith('91')) {
    return cleaned.slice(2);
  }
  if (cleaned.length === 10) {
    return cleaned;
  }
  return cleaned;
};

const formatColumnHeader = (header: string): string => {
  const parts = header.replace(/['"]/g, '').split('.');
  const lastPart = parts[parts.length - 1];
  const formatted = lastPart
    .replace(/([A-Z])/g, ' $1')
    .replace(/^./, (str) => str.toUpperCase());
  return formatted
    .replace('Id', 'ID')
    .replace('Url', 'URL')
    .replace('Pg', 'PG')
    .replace('Ug', 'UG');
};

const Page = () => {
  const [getAllServicesApplication, { isLoading: servicesLoading }] = useLazyGetAllServicesApplicationQuery();
  const [getAllContactForm, { isLoading: contactFormLoading }] = useLazyGetAllContactFormQuery();
  const [getAllUnVerifiedContactForm, { isLoading: unverifiedContactFormLoading }] = useLazyGetAllUnverifiedContactFormQuery();
  const [getAllUnVerifiedAdsForm, { isLoading: unverifiedAdsFormLoading }] = useLazyGetAllUnverifiedAdsFormQuery();
  const [getAllBankContactForm, { isLoading: bankContactFormLoading }] = useLazyGetAllBankContactFormQuery();
  const [getAllUnVerifiedBankContactForm, { isLoading: unverifiedBankContactFormLoading }] = useLazyGetAllUnverifiedBankContactFormQuery();
  const [getAllAdsForm, { isLoading: adsFormLoading }] = useLazyGetAllAdsFormQuery();
  const [getAllLoanEligibility, { isLoading: eligibilityFormLoading }] = useLazyGetCheckLoanEligibilityDataQuery();
  const [getAllToolContactForm, { isLoading: ToolFormloading }] = useLazyGetToolContactFormDataQuery();
  const [getAllLoanApplication, { isLoading: loanApplicationLoading }] = useLazyGetAllLoanApplicationQuery();
  const [downloadFilename, setDownloadFilename] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<string>('');
  const [tableData, setTableData] = useState<any[]>([]);
  const [headers, setHeaders] = useState<string[]>([]);
  const searchParams = useSearchParams();
  const id = searchParams.get('id');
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

  const [editContactForm] = useEditContactMutation();
  const [editServiceForm] = useEditServiceMutation();
  const [editLoanApplicationForm] = useEditLoanApplicationMutation();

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

      data.forEach((item: { name: any; number: any; email: any; _id: any; service: any; createdAt: any; updatedAt: any; lenders: any; loanAmount: any; status: any; country: any; loanType: any; }) => {
        const name = item.name || '';
        const number = formatPhoneNumber(item.number) || '';
        const email = item.email || '';

        const nameNumberKey = `NN-${name}-${number}`;
        const nameEmailKey = `NE-${name}-${email}`;
        const numberEmailKey = `NU-${number}-${email}`;

        let keyToUse = '';
        let groupType = '';

        if (groupedData[nameNumberKey]) {
          keyToUse = nameNumberKey;
          groupType = 'name-number';
        } else if (groupedData[nameEmailKey]) {
          keyToUse = nameEmailKey;
          groupType = 'name-email';
        } else if (groupedData[numberEmailKey]) {
          keyToUse = numberEmailKey;
          groupType = 'number-email';
        } else {
          keyToUse = nameNumberKey; // Default to name-number if no match
          groupType = 'name-number';
        }

        if (!groupedData[keyToUse]) {
          groupedData[keyToUse] = {
            _id: item._id,
            name: groupType === 'number-email' ? [name] : name,
            'Phone Number': groupType === 'name-email' ? [number] : number,
            email: groupType === 'name-number' ? [email] : email,
            service: item.service ? [item.service] : [],
            createdAt: dayjs(item.createdAt).format('DD/MM/YYYY'),
            updatedAt: dayjs(item.updatedAt).format('DD/MM/YYYY'),
            lenders: item.lenders || '',
            loanAmount: item.loanAmount || '',
            status: item.status || '',
            country: item.country || '',
            loanType: item.loanType || '',
          };
        } else {
          const existing = groupedData[keyToUse];
          if (groupType === 'name-number' && !existing.email.includes(email)) existing.email.push(email);
          if (groupType === 'number-email' && !existing.name.includes(name)) existing.name.push(name);
          if (groupType === 'name-email' && !existing['Phone Number'].includes(number)) existing['Phone Number'].push(number);
          if (item.service && !existing.service.includes(item.service)) existing.service.push(item.service);
        }
      });

      const filteredData = Object.values(groupedData).map((item: any) => ({
        ...item,
        name: Array.isArray(item.name) ? item.name.join(", ") : item.name,
        'Phone Number': Array.isArray(item['Phone Number']) ? item['Phone Number'].join(", ") : item['Phone Number'],
        email: Array.isArray(item.email) ? item.email.join(", ") : item.email,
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

      data.forEach((item: { name: any; number: any; email: any; _id: any; leadBySource: any; createdAt: any; updatedAt: any; }) => {
        const name = item.name || '';
        const number = formatPhoneNumber(item.number) || '';
        const email = item.email || '';

        const nameNumberKey = `NN-${name}-${number}`;
        const nameEmailKey = `NE-${name}-${email}`;
        const numberEmailKey = `NU-${number}-${email}`;

        let keyToUse = '';
        let groupType = '';

        if (groupedData[nameNumberKey]) {
          keyToUse = nameNumberKey;
          groupType = 'name-number';
        } else if (groupedData[nameEmailKey]) {
          keyToUse = nameEmailKey;
          groupType = 'name-email';
        } else if (groupedData[numberEmailKey]) {
          keyToUse = numberEmailKey;
          groupType = 'number-email';
        } else {
          keyToUse = nameNumberKey;
          groupType = 'name-number';
        }

        if (!groupedData[keyToUse]) {
          groupedData[keyToUse] = {
            _id: item._id,
            name: groupType === 'number-email' ? [name] : name,
            'Phone Number': groupType === 'name-email' ? [number] : number,
            email: groupType === 'name-number' ? [email] : email,
            leadBySource: item.leadBySource ? [item.leadBySource] : [],
            createdAt: dayjs(item.createdAt).format('DD/MM/YYYY'),
            updatedAt: dayjs(item.updatedAt).format('DD/MM/YYYY'),
          };
        } else {
          const existing = groupedData[keyToUse];
          if (groupType === 'name-number' && !existing.email.includes(email)) existing.email.push(email);
          if (groupType === 'number-email' && !existing.name.includes(name)) existing.name.push(name);
          if (groupType === 'name-email' && !existing['Phone Number'].includes(number)) existing['Phone Number'].push(number);
          if (item.leadBySource && !existing.leadBySource.includes(item.leadBySource)) existing.leadBySource.push(item.leadBySource);
        }
      });

      const filteredData = Object.values(groupedData).map((item: any) => ({
        ...item,
        name: Array.isArray(item.name) ? item.name.join(", ") : item.name,
        'Phone Number': Array.isArray(item['Phone Number']) ? item['Phone Number'].join(", ") : item['Phone Number'],
        email: Array.isArray(item.email) ? item.email.join(", ") : item.email,
        leadBySource: item.leadBySource.join(", "),
      }));

      setTableData(filteredData);
      setHeaders(Object.keys(filteredData[0] || {}));
    }
  };

  const extractUtmMedium = (url: string): string => {
    if (!url || !url.includes('utm_medium=')) return 'NA';

    try {
      const urlParams = new URLSearchParams(url.split('?')[1]);
      return urlParams.get('utm_medium') || 'NA';
    } catch (error) {
      return 'NA';
    }
  };

  const handleFetchAndViewContactForm = async () => {
    setDownloadFilename('ContactForm');
    setSelectedCategory('Applied Contact Form');

    const { data } = await getAllContactForm({});

    if (data) {
      const groupedData: Record<string, any> = {};

      data.forEach((item: {
        name: any;
        number: any;
        email: any;
        _id: any;
        targetCountry: any;
        price: any;
        leadBySource: any;
        onClickName: any;
        createdAt: string | number | dayjs.Dayjs | Date | null | undefined;
        updatedAt: string | number | dayjs.Dayjs | Date | null | undefined;
        loanAmount: any;
        lenders: any;
        status: any;
        loanType: any;
      }) => {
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
            campaignName: item.leadBySource ? [extractUtmMedium(item.leadBySource)] : [],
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
            groupedData[key].campaignName.push(extractUtmMedium(item.leadBySource));
          }
          if (item.onClickName && !groupedData[key].whereClicked.includes(item.onClickName)) {
            groupedData[key].whereClicked.push(item.onClickName);
          }
        }
      });

      const filteredData = Object.values(groupedData).map((item: any) => ({
        ...item,
        targetCountry: item.targetCountry.join(", "),
        price: item.price.join(", "),
        leadBySource: item.leadBySource.join(", "),
        campaignName: item.campaignName.join(", "),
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
      const groupedData: Record<string, any> = {};

      data.forEach((item: {
        name: any;
        number: any;
        email: any;
        _id: any;
        targetCountry: any;
        price: any;
        leadBySource: any;
        onClickName: any;
        createdAt: string | number | dayjs.Dayjs | Date | null | undefined;
        updatedAt: string | number | dayjs.Dayjs | Date | null | undefined;
        verified: any;
      }) => {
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
            campaignName: item.leadBySource ? [extractUtmMedium(item.leadBySource)] : [],
            whereClicked: item.onClickName ? [item.onClickName] : [],
            createdAt: dayjs(item.createdAt).format('DD/MM/YYYY'),
            updatedAt: dayjs(item.updatedAt).format('DD/MM/YYYY'),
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
            groupedData[key].campaignName.push(extractUtmMedium(item.leadBySource));
          }
          if (item.onClickName && !groupedData[key].whereClicked.includes(item.onClickName)) {
            groupedData[key].whereClicked.push(item.onClickName);
          }
        }
      });

      const filteredData = Object.values(groupedData).map((item: any) => ({
        ...item,
        targetCountry: item.targetCountry.join(", "),
        price: item.price.join(", "),
        leadBySource: item.leadBySource.join(", "),
        campaignName: item.campaignName.join(", "),
        whereClicked: item.whereClicked.join(", "),
      }));

      setTableData(filteredData);
      setHeaders(Object.keys(filteredData[0] || {}));
    }
  };

  const handleFetchAndViewLoanApplications = async () => {
    setDownloadFilename('LoanApplications');
    setSelectedCategory('Applied Loan Application');

    const { data } = await getAllLoanApplication({});

    if (data) {
      const groupedData: Record<string, any> = {};

      data.forEach((item: any) => {
        const name = item.name || '';
        const number = formatPhoneNumber(item.phoneNumber) || '';
        const email = item.email || '';

        const nameNumberKey = `NN-${name}-${number}`;
        const nameEmailKey = `NE-${name}-${email}`;
        const numberEmailKey = `NU-${number}-${email}`;

        let keyToUse = '';
        let groupType = '';

        if (groupedData[nameNumberKey]) {
          keyToUse = nameNumberKey;
          groupType = 'name-number';
        } else if (groupedData[nameEmailKey]) {
          keyToUse = nameEmailKey;
          groupType = 'name-email';
        } else if (groupedData[numberEmailKey]) {
          keyToUse = numberEmailKey;
          groupType = 'number-email';
        } else {
          keyToUse = nameNumberKey;
          groupType = 'name-number';
        }

        if (!groupedData[keyToUse]) {
          groupedData[keyToUse] = {
            name: groupType === 'number-email' ? [name] : name,
            email: groupType === 'name-number' ? [email] : email,
            profilePicUrl: item.profilePicUrl || '',
            'Phone Number': groupType === 'name-email' ? [number] : number,
            active: item.active || '',
            role: item.role || '',
            isPhoneverified: item.isPhoneverified || '',
            isEmailverified: item.isEmailverified || '',
            createdAt: dayjs(item.createdAt).format('DD/MM/YYYY'),
            updatedAt: dayjs(item.updatedAt).format('DD/MM/YYYY'),
            "loanDetails._id": item.loanDetails?._id || '',
            "loanDetails.user": item.loanDetails?.user || '',
            "loanDetails.loanAmount": item.loanDetails?.loanAmount || '',
            "loanDetails.loanType": item.loanDetails?.loanType || '',
            "loanDetails.createdAt": item.loanDetails?.createdAt ? dayjs(item.loanDetails.createdAt).format('DD/MM/YYYY') : '',
            "loanDetails.updatedAt": item.loanDetails?.updatedAt ? dayjs(item.loanDetails.updatedAt).format('DD/MM/YYYY') : '',
            collateralData: item.collateralData || '',
            nonCollateralData: item.nonCollateralData || '',
            "acadmicDetails._id": item.acadmicDetails?._id || '',
            "acadmicDetails.admissionStatus": item.acadmicDetails?.admissionStatus || '',
            "acadmicDetails.university": item.acadmicDetails?.university || '',
            "acadmicDetails.courseType": item.acadmicDetails?.courseType || '',
            "acadmicDetails.courseName": item.acadmicDetails?.courseName || '',
            "acadmicDetails.courseDuration": item.acadmicDetails?.courseDuration || '',
            "acadmicDetails.languageExam": item.acadmicDetails?.languageExam || '',
            "acadmicDetails.aptitudeExam": item.acadmicDetails?.aptitudeExam || '',
            "acadmicDetails.previousDegreeName": item.acadmicDetails?.previousDegreeName || '',
            "acadmicDetails.previousDegreeMarks": item.acadmicDetails?.previousDegreeMarks || '',
            "status": item.loanDetails?.applicationStatus || '',
            "lenders": item.loanDetails?.lenders || '',
            "country": item.loanDetails?.country || '',
          };
        } else {
          const existing = groupedData[keyToUse];
          if (groupType === 'name-number' && !existing.email.includes(email)) existing.email.push(email);
          if (groupType === 'number-email' && !existing.name.includes(name)) existing.name.push(name);
          if (groupType === 'name-email' && !existing['Phone Number'].includes(number)) existing['Phone Number'].push(number);
        }
      });

      const filteredData = Object.values(groupedData).map((item: any) => ({
        ...item,
        name: Array.isArray(item.name) ? item.name.join(", ") : item.name,
        'Phone Number': Array.isArray(item['Phone Number']) ? item['Phone Number'].join(", ") : item['Phone Number'],
        email: Array.isArray(item.email) ? item.email.join(", ") : item.email,
      }));

      setTableData(filteredData);
      setHeaders(Object.keys(filteredData[0] || {}));
    }
  };

  const handleFetchAndViewEligibility = async () => {
    setDownloadFilename('CheckLoanEligibility');
    setSelectedCategory('Applied Check-loan-eligibility-tool');

    const { data } = await getAllLoanEligibility({});

    if (data) {
      const groupedData: Record<string, any> = {};

      data.forEach((item: any) => {
        const name = item.name || '';
        const number = formatPhoneNumber(item.mobileNumber) || '';
        const email = item.email || '';

        // Define keys for grouping
        const nameNumberKey = `NN-${name}-${number}`;
        const nameEmailKey = `NE-${name}-${email}`;
        const numberEmailKey = `NU-${number}-${email}`;

        let keyToUse = '';
        let groupType = '';

        // Prioritize number-email match first if number and email are identical
        if (number && email && groupedData[numberEmailKey]) {
          keyToUse = numberEmailKey;
          groupType = 'number-email';
        } else if (name && number && groupedData[nameNumberKey]) {
          keyToUse = nameNumberKey;
          groupType = 'name-number';
        } else if (name && email && groupedData[nameEmailKey]) {
          keyToUse = nameEmailKey;
          groupType = 'name-email';
        } else {
          // If no match, check which pair to use based on data
          if (number && email) {
            keyToUse = numberEmailKey;
            groupType = 'number-email';
          } else if (name && number) {
            keyToUse = nameNumberKey;
            groupType = 'name-number';
          } else if (name && email) {
            keyToUse = nameEmailKey;
            groupType = 'name-email';
          } else {
            keyToUse = `${item._id}`; // Fallback to unique ID if no pairs match
            groupType = 'none';
          }
        }

        if (!groupedData[keyToUse]) {
          groupedData[keyToUse] = {
            _id: item._id,
            name: groupType === 'number-email' ? [name] : name,
            email: groupType === 'name-number' ? [email] : email,
            'Phone Number': groupType === 'name-email' ? [number] : number,
            countryCode: item.countryCode || '',
            agreeTerms: item.agreeTerms || '',
            selectedCountry: item.country || '',
            course: item.course || '',
            intake: item.intake || '',
            university: item.university || '',
            admissionStatus: item.admissionStatus || '',
            tenthMarks: item.tenthMarks || '',
            twelfthMarks: item.twelfthMarks || '',
            ugMarks: item.ugMarks || '',
            pgMarks: item.pgMarks || '',
            Amount: item.loanAmount || '',
            loanTypes: item.loanType || '',
            loanTenure: item.loanTenure || '',
            coApplicantIncome: item.coApplicantIncome || '',
            collateralType: item.collateralType || '',
            collateralValue: item.collateralValue || '',
            score: item.score || '',
            eligibility: item.eligibility || '',
            createdAt: dayjs(item.createdAt).format('DD/MM/YYYY'),
            updatedAt: dayjs(item.updatedAt).format('DD/MM/YYYY'),
          };
        } else {
          const existing = groupedData[keyToUse];
          if (groupType === 'name-number' && !existing.email.includes(email)) {
            existing.email = Array.isArray(existing.email) ? [...existing.email, email] : [existing.email, email];
          }
          if (groupType === 'number-email' && !existing.name.includes(name)) {
            existing.name = Array.isArray(existing.name) ? [...existing.name, name] : [existing.name, name];
          }
          if (groupType === 'name-email' && !existing['Phone Number'].includes(number)) {
            existing['Phone Number'] = Array.isArray(existing['Phone Number']) ? [...existing['Phone Number'], number] : [existing['Phone Number'], number];
          }
        }
      });

      const filteredData = Object.values(groupedData).map((item: any) => ({
        ...item,
        name: Array.isArray(item.name) ? item.name.join(", ") : item.name,
        'Phone Number': Array.isArray(item['Phone Number']) ? item['Phone Number'].join(", ") : item['Phone Number'],
        email: Array.isArray(item.email) ? item.email.join(", ") : item.email,
      }));

      setTableData(filteredData);
      setHeaders(Object.keys(filteredData[0] || {}));
    }
  };

  const handleFetchAndViewAdsForm = async () => {
    setDownloadFilename('new-ads-form');
    setSelectedCategory('Applied Ads Contact Form');

    const { data } = await getAllAdsForm({});

    if (data) {
      const groupedData: Record<string, any> = {};

      data.forEach((item: {
        loanType: any;
        fullName: any;
        mobileNumber: any;
        email: any;
        _id: any;
        targetCountry: any;
        intake: any;
        courseLevel: any;
        loanAmount: any;
        testTaken: any;
        websiteUrl: any;
        status: any;
        createdAt: string | number | dayjs.Dayjs | Date | null | undefined;
        updatedAt: string | number | dayjs.Dayjs | Date | null | undefined;
      }) => {
        const key = `${item.fullName}-${item.mobileNumber}-${item.email}`;

        if (!groupedData[key]) {
          groupedData[key] = {
            _id: item._id,
            LoanType: item.loanType || '',
            fullName: item.fullName || '',
            mobileNumber: formatPhoneNumber(item.mobileNumber),
            email: item.email,
            targetCountry: item.targetCountry || '',
            intake: item.intake || '',
            courseLevel: item.courseLevel || '',
            LoanAmount: item.loanAmount || '',
            testTaken: item.testTaken ? item.testTaken : [],
            websiteUrl: item.websiteUrl || '',
            createdAt: dayjs(item.createdAt).format('DD/MM/YYYY'),
            updatedAt: dayjs(item.updatedAt).format('DD/MM/YYYY'),
            status: item.status || '',
          };
        } else {
          const existing = groupedData[key];
          if (item.testTaken && !existing.testTaken.includes(item.testTaken)) {
            existing.testTaken.push(item.testTaken);
          }
        }
      });

      const filteredData = Object.values(groupedData).map((item: any) => ({
        ...item,
        testTaken: item.testTaken.join(", "),
      }));

      setTableData(filteredData);
      setHeaders(Object.keys(filteredData[0] || {}));
    }
  };

  const handleFetchAndViewUnVerifyAdsForm = async () => {
    setDownloadFilename('unverifiedAdsForm');
    setSelectedCategory('Applied unVerified Ads Contact Form');

    const { data } = await getAllUnVerifiedAdsForm({});

    if (data) {
      const groupedData: Record<string, any> = {};

      data.forEach((item: {
        loanType: any;
        fullName: any;
        mobileNumber: any;
        email: any;
        _id: any;
        targetCountry: any;
        intake: any;
        courseLevel: any;
        loanAmount: any;
        testTaken: any;
        websiteUrl: any;
        verified: any;
        status: any;
        createdAt: string | number | dayjs.Dayjs | Date | null | undefined;
        updatedAt: string | number | dayjs.Dayjs | Date | null | undefined;
      }) => {
        const key = `${item.fullName}-${item.mobileNumber}-${item.email}`;

        if (!groupedData[key]) {
          groupedData[key] = {
            _id: item._id,
            'Phone Verified': item.verified || '',
            LoanType: item.loanType || '',
            fullName: item.fullName || '',
            mobileNumber: formatPhoneNumber(item.mobileNumber),
            email: item.email,
            targetCountry: item.targetCountry || '',
            intake: item.intake || '',
            courseLevel: item.courseLevel || '',
            LoanAmount: item.loanAmount || '',
            testTaken: item.testTaken ? item.testTaken : [],
            websiteUrl: item.websiteUrl || '',
            createdAt: dayjs(item.createdAt).format('DD/MM/YYYY'),
            updatedAt: dayjs(item.updatedAt).format('DD/MM/YYYY'),
            status: item.status || '',
          };
        } else {
          const existing = groupedData[key];
          if (item.testTaken && !existing.testTaken.includes(item.testTaken)) {
            existing.testTaken.push(item.testTaken);
          }
        }
      });

      const filteredData = Object.values(groupedData).map((item: any) => ({
        ...item,
        testTaken: item.testTaken.join(", "),
      }));

      setTableData(filteredData);
      setHeaders(Object.keys(filteredData[0] || {}));
    }
  };

  const handleFetchAndViewBankForm = async () => {
    setDownloadFilename('bank-contact-form');
    setSelectedCategory('Applied Bank Contact Form');

    const { data } = await getAllBankContactForm({});

    if (data) {
      const groupedData: Record<string, any> = {};

      data.forEach((item: {
        _id: { $oid: string };
        name: string;
        number: string;
        email: string;
        loanAmount: string;
        websiteUrl: string;
        loanType: string;
        verified: string;
        createdAt: any;
        updatedAt: any;
      }) => {
        const key = `${item.name}-${item.number}-${item.email}`;

        if (!groupedData[key]) {
          groupedData[key] = {
            _id: item._id,
            LoanType: item.loanType || '',
            fullName: item.name || '',
            mobileNumber: formatPhoneNumber(item.number),
            email: item.email,
            websiteUrl: item.websiteUrl || '',
            LoanAmount: item.loanAmount || '',
            createdAt: dayjs(item.createdAt).format('DD/MM/YYYY'),
            updatedAt: dayjs(item.updatedAt).format('DD/MM/YYYY'),
            status: '', // status is not provided in the data
          };
        }
      });

      const filteredData = Object.values(groupedData).map((item: any) => ({
        ...item,
      }));

      setTableData(filteredData);
      setHeaders(Object.keys(filteredData[0] || {}));
    }
  };

  const handleFetchAndViewUnVerifyBankForm = async () => {
    setDownloadFilename('unverifiedBankForm');
    setSelectedCategory('Applied unVerified Bank Contact Form');

    const { data } = await getAllUnVerifiedBankContactForm({});

    if (data) {
      const groupedData: Record<string, any> = {};

      data.forEach((item: {
        _id: { $oid: string };
        name: string;
        number: string;
        email: string;
        loanAmount: string;
        websiteUrl: string;
        loanType: string;
        verified: string;
        createdAt: any;
        updatedAt: any;
      }) => {
        const key = `${item.name}-${item.number}-${item.email}`;

        if (!groupedData[key]) {
          groupedData[key] = {
            _id: item._id,
            'Phone Verified': item.verified || '',
            LoanType: item.loanType || '',
            fullName: item.name || '',
            mobileNumber: formatPhoneNumber(item.number),
            email: item.email,
            websiteUrl: item.websiteUrl || '',
            LoanAmount: item.loanAmount || '',
            createdAt: dayjs(item.createdAt).format('DD/MM/YYYY'),
            updatedAt: dayjs(item.updatedAt).format('DD/MM/YYYY'),
            status: '', // status is not provided in the data
          };
        }
      });

      const filteredData = Object.values(groupedData).map((item: any) => ({
        ...item,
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
    if (selectedCategory === 'Applied Services') {
      editServiceForm({ serviceId: id, key: field, value }).then((res: any) => {
        handleFetchAndViewServices();
        toast.success(res.data.message, { style: { marginTop: "80px" } });
      }).catch((err: any) =>
        toast.error('Failed to update service form application', { style: { marginTop: "80px" } })
      );
    } else if (selectedCategory === 'Applied Contact Form') {
      editContactForm({ formId: id, key: field, value }).then((res: any) => {
        handleFetchAndViewContactForm();
        toast.success(res.data.message, { style: { marginTop: "80px" } });
      }).catch((err: any) =>
        toast.error('Failed to update contact form application', { style: { marginTop: "80px" } })
      );
    } else if (selectedCategory === 'Applied Loan Application') {
      editLoanApplicationForm({ submittedLoanId: id, key: field, value }).then((res: any) => {
        handleFetchAndViewLoanApplications();
        toast.success(res.data.message, { style: { marginTop: "80px" } });
      }).catch((err) =>
        toast.error('Failed to update loan application', { style: { marginTop: "80px" } })
      );
    }
    console.log(`${field} changed to ${value}`);
  };

  const parseLoanAmount = (amount: string | number): number => {
    if (!amount) return 0;
    const amountStr = typeof amount === "number" ? amount.toString() : amount;
    if (selectedCategory !== "Applied Check-loan-eligibility-tool") {
      const cleanedValue = amountStr.replace("L", "").replace("Cr+", "100");
      return parseFloat(cleanedValue) * (amountStr.includes("Cr+") ? 100 : 1);
    } else {
      return parseFloat(amountStr) / 100000;
    }
  };

  const renderTableData = () =>
    tableData
      .filter((row) => {
        const matchesSearchTerm =
          (row.name?.toLowerCase() || "").includes(searchTerm.toLowerCase()) ||
          (row.email?.toLowerCase() || "").includes(searchTerm.toLowerCase()) ||
          (row['Phone Number'] || "").includes(searchTerm);
        return matchesSearchTerm;
      })
      .filter((row) => {
        const createdAt = dayjs(row.createdAt, "DD/MM/YYYY");
        const isWithinDateRange =
          (!dateFrom || createdAt.isSameOrAfter(dayjs(dateFrom).startOf('day'))) &&
          (!dateTo || createdAt.isSameOrBefore(dayjs(dateTo).endOf('day')));

        const amountValue =
          selectedCategory === "Applied Loan Application"
            ? row["loanDetails.loanAmount"] || ""
            : selectedCategory === "Applied Check-loan-eligibility-tool"
              ? row.Amount || ""
              : row.loanAmount || "";
        const amount = parseLoanAmount(amountValue);

        const fromAmount = amountFrom ? parseLoanAmount(amountFrom) : null;
        const toAmount = amountTo ? parseLoanAmount(amountTo) : null;
        const isWithinAmountRange =
          (!fromAmount || amount >= fromAmount) && (!toAmount || amount <= toAmount);

        const rowLender = selectedCategory === "Applied Loan Application" ? row.lenders : row.lenders || "";
        const matchesLender = !lender || rowLender.includes(lender);

        const rowStatus = selectedCategory === "Applied Loan Application" ? row.status : row.status || "";
        const matchesStatus = !status || rowStatus.includes(status);

        const rowLoanType =
          selectedCategory === "Applied Loan Application"
            ? row["loanDetails.loanType"] || ""
            : row.loanType || "";
        const matchesLoanType = !loanType || rowLoanType.includes(loanType);

        const rowCountry =
          selectedCategory === "Applied Contact Form" ? row.targetCountry : row.country || "";
        const matchesCountry = !country || rowCountry.includes(country);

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
        const aAmountValue =
          selectedCategory === "Applied Loan Application"
            ? a["loanDetails.loanAmount"] || ""
            : a.loanAmount || "";
        const bAmountValue =
          selectedCategory === "Applied Loan Application"
            ? b["loanDetails.loanAmount"] || ""
            : b.loanAmount || "";
        const aAmount = parseLoanAmount(aAmountValue);
        const bAmount = parseLoanAmount(bAmountValue);
        return order === "low-high" ? aAmount - bAmount : bAmount - aAmount;
      })
      .reverse()
      .map((row, rowIndex) => (
        <TableRow key={rowIndex}>
          {headers.map((header) => (
            <TableCell key={header}>
              {header === 'lenders' ? (
                <select value={row.lenders} className='border border-black p-2 rounded-lg bg-neutral-100' onChange={(e) => {
                  selectedCategory !== 'Applied Loan Application' ?
                    handleFieldChange(row._id, 'lenders', e.target.value) :
                    handleFieldChange(row['loanDetails._id'], 'lenders', e.target.value);
                }}>
                  <option value="" disabled>Select Lender</option>
                  {[
                    "Avanse", "Incred", "Credila", "SBI", "Auxilo", "Leap Finance", "ICICI Bank",
                    "Bank of Baroda", "Prodigy Finance", "Axis Bank", "Punjab National Bank", "IDFC",
                    "Tata Capital", "Union Bank", "Propelld", "Others",
                  ].map((lender) => (
                    <option key={lender} value={lender}>{lender}</option>
                  ))}
                </select>
              ) : header === 'status' ? (
                <select value={row.status} className='border border-black p-2 rounded-lg bg-neutral-100' onChange={(e) => {
                  selectedCategory !== 'Applied Loan Application' ?
                    handleFieldChange(row._id, 'status', e.target.value) :
                    handleFieldChange(row['loanDetails._id'], 'applicationStatus', e.target.value);
                }}>
                  <option value="" disabled>Select Status</option>
                  <option value="submitted">submitted</option>
                  <option value="Application filed">Application filed</option>
                  <option value="Amount Disbursed">Amount Disbursed</option>
                  <option value="Rejected">Rejected</option>
                </select>
              ) : header === 'country' ? (
                <select value={row.country} className='border border-black p-2 rounded-lg bg-neutral-100' onChange={(e) => {
                  selectedCategory !== 'Applied Loan Application' ?
                    handleFieldChange(row._id, 'country', e.target.value) :
                    handleFieldChange(row['loanDetails._id'], 'country', e.target.value);
                }}>
                  <option value="" disabled>Select Country</option>
                  {selectedCategory === "Applied Contact Form" ? (
                    ["United States", "Canada", "United Kingdom", "Australia", "Ireland", "Germany", "France", "Japan", "Other"].map((country) => (
                      <option key={country} value={country}>{country}</option>
                    ))
                  ) : (
                    ["USA", "Canada", "UK", "Australia", "Ireland", "Germany", "France", "Japan", "Other"].map((country) => (
                      <option key={country} value={country}>{country}</option>
                    ))
                  )}
                </select>
              ) : header === 'loanType' ? (
                <select value={row.loanType} className='border border-black p-2 rounded-lg bg-neutral-100' onChange={(e) => {
                  selectedCategory !== 'Applied Loan Application' ?
                    handleFieldChange(row._id, 'loanType', e.target.value) :
                    handleFieldChange(row['loanDetails._id'], 'loanType', e.target.value);
                }}>
                  <option value="" disabled>Select Loan Type</option>
                  <option value="Secured Loan">Secured Loan</option>
                  <option value="Unsecured Loan">Unsecured Loan</option>
                  <option value="Without co-applicant & without collateral">Without co-applicant & without collateral</option>
                </select>
              ) : header === 'loanAmount' ? (
                <select value={row.loanAmount} className='border border-black p-2 rounded-lg bg-neutral-100'
                  onChange={(e) => {
                    selectedCategory !== 'Applied Loan Application' ?
                      handleFieldChange(row._id, 'loanAmount', e.target.value) :
                      handleFieldChange(row['loanDetails._id'], 'loanAmount', e.target.value);
                  }}>
                  <option value="" disabled>Select Amount Range</option>
                  {amountOptions.map((amount) => (
                    <option key={amount} value={amount}>{amount}</option>
                  ))}
                </select>
              ) : (
                typeof row[header] === 'object' && row[header] !== null
                  ? JSON.stringify(row[header])
                  : row[header]
              )}
            </TableCell>
          ))}
        </TableRow>
      ));

  if (id !== 'why-not' || !id) {
    return <NotFound />;
  }

  return (
    <Nav>
      <div className='px-10'>
        <div className="flex flex-wrap gap-10 mt-20">
          <button
            className="shin bg-custom-effect p-2 rounded-10 text-white font-bold hover:scale-105 transition-custom"
            onClick={handleFetchAndViewServices}
            disabled={servicesLoading}
          >
            {servicesLoading ? 'loading...' : 'View All Services Applications'}
          </button>
          <button
            className="shin bg-custom-effect p-2 rounded-10 text-white font-bold hover:scale-105 transition-custom"
            onClick={handleFetchAndViewContactForm}
            disabled={contactFormLoading}
          >
            {contactFormLoading ? 'loading...' : 'View All Contact Form'}
          </button>
          <button
            className="shin bg-custom-effect p-2 rounded-10 text-white font-bold hover:scale-105 transition-custom"
            onClick={handleFetchAndViewLoanApplications}
            disabled={loanApplicationLoading}
          >
            {loanApplicationLoading ? 'loading...' : 'View All Loan Applications'}
          </button>
          <button
            className="shin bg-custom-effect p-2 rounded-10 text-white font-bold hover:scale-105 transition-custom"
            onClick={handleFetchAndViewEligibility}
          >
            {eligibilityFormLoading ? 'loading...' : 'View Check loan Eligibility'}
          </button>
          <button
            className="bg-custom-effect p-2 rounded-10 text-white font-bold hover:scale-105 transition-custom"
            onClick={handleFetchToolContactForm}
            disabled={ToolFormloading}
          >
            {ToolFormloading ? 'Loading...' : 'View All Tool Contact Forms'}
          </button>
          <button
            className="shin bg-custom-effect p-2 rounded-10 text-white font-bold hover:scale-105 transition-custom"
            onClick={handleFetchAndViewUnVerifyContactForm}
            disabled={unverifiedContactFormLoading}
          >
            {unverifiedContactFormLoading ? 'loading...' : 'View All Unverified Contact Form'}
          </button>

          <button
            className="shin bg-custom-effect p-2 rounded-10 text-white font-bold hover:scale-105 transition-custom"
            onClick={handleFetchAndViewAdsForm}
            disabled={adsFormLoading}
          >
            {adsFormLoading ? 'loading...' : 'View All Ads Form'}
          </button>

          <button
            className="shin bg-custom-effect p-2 rounded-10 text-white font-bold hover:scale-105 transition-custom"
            onClick={handleFetchAndViewUnVerifyAdsForm}
            disabled={unverifiedAdsFormLoading}
          >
            {unverifiedAdsFormLoading ? 'loading...' : 'View All Unverified Ads Form'}
          </button>

          <button
            className="shin bg-custom-effect p-2 rounded-10 text-white font-bold hover:scale-105 transition-custom"
            onClick={handleFetchAndViewBankForm}
            disabled={bankContactFormLoading}
          >
            {bankContactFormLoading ? 'loading...' : 'View All Bank Contact Form'}
          </button>

          <button
            className="shin bg-custom-effect p-2 rounded-10 text-white font-bold hover:scale-105 transition-custom"
            onClick={handleFetchAndViewUnVerifyBankForm}
            disabled={unverifiedBankContactFormLoading}
          >
            {unverifiedBankContactFormLoading ? 'loading...' : 'View All Unverified Bank Contact Form'}
          </button>

        </div>
      </div>
      <div className='mt-8 px-6'>
        {selectedCategory ? (
          <div className="border border-[#DFE2E6] p-6 rounded-3xl">
            <p className='font-bold text-center py-10 text-3xl'>{selectedCategory}</p>

            {tableData.length > 0 && (
              <>
                <div className='flex justify-between'>
                  <div className='flex items-start gap-2'>
                    <p className='text-3xl font-semibold'>All Students</p>
                    <Button
                      color="secondary"
                      onClick={() => downloadExcel(tableData, downloadFilename)}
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
                      className="border border-[#4479CE] bg-[#F9FBFF] rounded-lg py-1 w-[160px] sm:w-[180px]"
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
                          <div className="mb-4">
                            <label className="block text-gray-600">By Lender</label>
                            <select
                              className="w-full border p-2 rounded"
                              value={lender}
                              onChange={(e) => setLender(e.target.value)}
                            >
                              <option value="">Select Lender</option>
                              {[
                                "Avanse", "Incred", "Credila", "SBI", "Auxilo", "Leap Finance", "ICICI Bank",
                                "Bank of Baroda", "Prodigy Finance", "Axis Bank", "Punjab National Bank", "IDFC",
                                "Tata Capital", "Union Bank", "Propelld", "Others",
                              ].map((lend) => (
                                <option key={lend} value={lend}>{lend}</option>
                              ))}
                            </select>
                          </div>
                          <div className="mb-4">
                            <label className="block text-gray-600">By Status</label>
                            <select
                              className="w-full border p-2 rounded"
                              value={status}
                              onChange={(e) => setStatus(e.target.value)}
                            >
                              <option value="">Select Status</option>
                              {["Application filed", "Amount Disbursed", "Rejected"].map((stat) => (
                                <option key={stat} value={stat}>{stat}</option>
                              ))}
                            </select>
                          </div>
                          <div className="mb-4">
                            <label className="block text-gray-600">By Loan Type</label>
                            <select
                              className="w-full border p-2 rounded"
                              value={loanType}
                              onChange={(e) => setLoanType(e.target.value)}
                            >
                              <option value="">Select Type</option>
                              {["Secured Loan", "Unsecured Loan", "Without coapplicant & without collateral"].map((type) => (
                                <option key={type} value={type}>{type}</option>
                              ))}
                            </select>
                          </div>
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
                                  <option key={country} value={country}>{country}</option>
                                ))
                              ) : (
                                ["USA", "Canada", "UK", "Australia", "Ireland", "Germany", "France", "Japan", "Other"].map((country) => (
                                  <option key={country} value={country}>{country}</option>
                                ))
                              )}
                            </select>
                          </div>
                          <div className="flex justify-between mt-4">
                            <button onClick={() => { togglePopup(); resetFilters(); }} className="border border-gray-400 px-4 py-2 rounded text-gray-600">
                              Discard Filter
                            </button>
                            <button onClick={togglePopup} className="bg-gradient-to-r from-purple-500 to-blue-500 px-4 py-2 rounded text-white">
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
        ) : <></>}
      </div>
    </Nav>
  );
};

export default Page;