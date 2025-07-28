'use client';

import {
  useEditContactMutation,
  useEditLoanApplicationMutation,
  useEditServiceMutation,
  useEditUnverifiedFormMutation,
  useEditNewAdsFormMutation,
  useEditUnverifiedNewAdsFormMutation,
  useEditBankContactFormMutation,
  useEditUnverifiedBankContactFormMutation,
  useLazyGetAllAdsFormQuery,
  useLazyGetAllBankContactFormQuery,
  useLazyGetAllContactFormQuery,
  useLazyGetAllLoanApplicationQuery,
  useLazyGetAllServicesApplicationQuery,
  useLazyGetAllUnverifiedAdsFormQuery,
  useLazyGetAllUnverifiedBankContactFormQuery,
  useLazyGetAllUnverifiedContactFormQuery,
  useLazyGetAllServicesUnverifiedApplicationQuery,
} from '@/store/api/homeApi';
import React, { useEffect, useState } from 'react';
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
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Typography,
  Grid,
  IconButton,
  Box,
} from '@mui/material';
import { useSearchParams } from 'next/navigation';
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import TuneIcon from '@mui/icons-material/Tune';
import VisibilityIcon from '@mui/icons-material/Visibility';
import { useEditCheckLoanEligibilityFormMutation, useEditToolContactFormMutation, useLazyGetCheckLoanEligibilityDataQuery, useLazyGetToolContactFormDataQuery } from '@/store/api/toolsApi';
import dayjs from 'dayjs';
import isSameOrAfter from 'dayjs/plugin/isSameOrAfter';
import isSameOrBefore from 'dayjs/plugin/isSameOrBefore';
import toast from 'react-hot-toast';
import { useEditLoanTermsMutation, useEditUnverifiedLoanTermsMutation, useLazyGetAllLoanTermsQuery, useLazyGetAllUnverifiedLoanTermsQuery } from '@/store/api/servicesApi';

// Extend dayjs with the plugins
dayjs.extend(isSameOrAfter);
dayjs.extend(isSameOrBefore);

const formatPhoneNumber = (phone: string | number | undefined): string => {
  if (!phone) return '';
  const cleaned = phone?.toString().replace(/\D/g, '');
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

const Leads = () => {
  const [getAllServicesApplication, { isLoading: servicesLoading }] = useLazyGetAllServicesApplicationQuery();
  const [getAllServicesUnverifiedApplication, { isLoading: servicesUnverifiedLoading }] = useLazyGetAllServicesUnverifiedApplicationQuery();
  const [getAllLoanTerms, { isLoading: loanTermsLoading }] = useLazyGetAllLoanTermsQuery();
  const [getAllUnverifiedLoanTerms, { isLoading: unverifiedLoanTermsLoading }] = useLazyGetAllUnverifiedLoanTermsQuery();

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
  const [verifiedStatus, setVerifiedStatus] = useState("");
  const [lender, setLender] = useState("");
  const [status, setStatus] = useState("");
  const [loanType, setLoanType] = useState("");
  const [country, setCountry] = useState("");
  const [buttonName, setButtonName] = useState("");
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [selectedRow, setSelectedRow] = useState<any>(null);
  const [dialogOpen, setDialogOpen] = useState<boolean>(false);

  const [editContactForm] = useEditContactMutation();
  const [editServiceForm] = useEditServiceMutation();
  const [editLoanApplicationForm] = useEditLoanApplicationMutation();
  const [editUnverifiedForm] = useEditUnverifiedFormMutation();
  const [editNewAdsForm] = useEditNewAdsFormMutation();
  const [editUnverifiedNewAdsForm] = useEditUnverifiedNewAdsFormMutation();
  const [editBankContactForm] = useEditBankContactFormMutation();
  const [editUnverifiedBankContactForm] = useEditUnverifiedBankContactFormMutation();
  const [editCheckLoanEligibilityForm] = useEditCheckLoanEligibilityFormMutation();
  const [editToolContactForm] = useEditToolContactFormMutation();
  const [editLoanTerm] = useEditLoanTermsMutation();
  const [editUnverifiedLoanTerm] = useEditUnverifiedLoanTermsMutation();

  const togglePopup = () => setIsOpen(!isOpen);
  const handleDialogOpen = (row: any) => {
    setSelectedRow(row);
    setDialogOpen(true);
  };
  const handleDialogClose = () => {
    setDialogOpen(false);
    setSelectedRow(null);
  };

  const resetFilters = () => {
    setDateFrom(null);
    setDateTo(null);
    setAmountFrom("");
    setAmountTo("");
    setOrder("");
    setVerifiedStatus("");
    setLender("");
    setStatus("");
    setLoanType("");
    setCountry("");
    setButtonName("");
  };

  const downloadExcel = (data: any[], filename: string) => {
    const updatedData = data.map((item) => {
      try {
        const url = new URL(item.websiteUrl);
        const utmMedium = url.searchParams.get('utm_medium');
        if (utmMedium) {
          return { ...item, campaignURL: item.websiteUrl };
        }
      } catch (e) { }
      return { ...item };
    });

    // Sort by createdAt descending
    const sortedData = updatedData.sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );

    const worksheet = XLSX.utils.json_to_sheet(sortedData);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Sheet1');
    XLSX.writeFile(workbook, `${filename}.xlsx`);
  };

  const extractUtmMedium = (url: string): string => {
    if (!url || !url.includes('utm_medium=')) return 'N/A';
    try {
      const urlParams = new URLSearchParams(url.split('?')[1]);
      return urlParams.get('utm_medium') || 'N/A';
    } catch (error) {
      return 'N/A';
    }
  };

  const handleFetchAllData = async () => {
    setIsLoading(true);
    setDownloadFilename('AllLeads');
    setSelectedCategory('All Leads');

    try {
      // Fetch all data in parallel, including loan terms and unverified loan terms and unverified services
      const [
        servicesResponse,
        unverifiedServicesResponse,
        contactFormResponse,
        unverifiedContactFormResponse,
        adsFormResponse,
        unverifiedAdsFormResponse,
        bankContactFormResponse,
        unverifiedBankContactFormResponse,
        loanApplicationResponse,
        loanEligibilityResponse,
        toolContactFormResponse,
        loanTermsResponse,
        unverifiedLoanTermsResponse
      ] = await Promise.all([
        getAllServicesApplication({}),
        getAllServicesUnverifiedApplication({}),
        getAllContactForm({}),
        getAllUnVerifiedContactForm({}),
        getAllAdsForm({}),
        getAllUnVerifiedAdsForm({}),
        getAllBankContactForm({}),
        getAllUnVerifiedBankContactForm({}),
        getAllLoanApplication({}),
        getAllLoanEligibility({}),
        getAllToolContactForm({}),
        getAllLoanTerms({}),
        getAllUnverifiedLoanTerms({})
      ]);

      // Process all data and combine into a single array
      const allData: any[] = [];

      // Process services data (verified)
      if (servicesResponse.data) {
        servicesResponse.data.forEach((item: any) => {
          allData.push({
            _id: item._id,
            name: item.name || '',
            email: item.email || '',
            'Phone Number': formatPhoneNumber(item.number) || '',
            campaignName: 'N/A',
            createdAt: item.createdAt || '',
            status: item.status || '',
            buttonName: 'Services',
            subCategory: item.service || '',
            websiteUrl: item.websiteUrl || '',
            onClickName: 'Fill this form to apply button',
            verified: 'Verified',
            fullData: item
          });
        });
      }

      // Process services data (unverified)
      if (unverifiedServicesResponse.data) {
        unverifiedServicesResponse.data.forEach((item: any) => {
          allData.push({
            _id: item._id,
            name: item.name || '',
            email: item.email || '',
            'Phone Number': formatPhoneNumber(item.number) || '',
            campaignName: 'N/A',
            createdAt: item.createdAt || '',
            status: item.status || '',
            buttonName: 'Services',
            subCategory: item.service || '',
            websiteUrl: item.websiteUrl || '',
            onClickName: 'Fill this form to apply button',
            verified: 'Unverified',
            fullData: item
          });
        });
      }

      // Process loan terms data (verified)
      if (loanTermsResponse.data) {
        loanTermsResponse.data.forEach((item: any) => {
          allData.push({
            _id: item._id,
            name: item.name || '',
            email: item.email || '',
            'Phone Number': formatPhoneNumber(item.number) || '',
            campaignName: 'N/A',
            createdAt: item.createdAt || '',
            status: item.status || '',
            buttonName: 'Loan Terms',
            subCategory: item.loanType || '',
            websiteUrl: item.websiteUrl || '',
            onClickName: 'Loan Terms Form',
            verified: 'Verified',
            fullData: item
          });
        });
      }

      // Process loan terms data (unverified)
      if (unverifiedLoanTermsResponse.data) {
        unverifiedLoanTermsResponse.data.forEach((item: any) => {
          allData.push({
            _id: item._id,
            name: item.name || '',
            email: item.email || '',
            'Phone Number': formatPhoneNumber(item.number) || '',
            campaignName: 'N/A',
            createdAt: item.createdAt || '',
            status: item.status || '',
            buttonName: 'Loan Terms',
            subCategory: item.loanType || '',
            websiteUrl: item.websiteUrl || '',
            onClickName: 'Loan Terms Form',
            verified: 'Unverified',
            fullData: item
          });
        });
      }

      // Process contact form data
      if (contactFormResponse.data) {
        contactFormResponse.data.forEach((item: any) => {
          allData.push({
            _id: item._id,
            name: item.name || '',
            email: item.email || '',
            'Phone Number': formatPhoneNumber(item.number) || '',
            campaignName: item.leadBySource ? extractUtmMedium(item.leadBySource) : 'N/A',
            createdAt: item.createdAt || '',
            status: item.status || '',
            websiteUrl: item.leadBySource || 'Home-page',
            buttonName: (extractUtmMedium(item.leadBySource) == 'N/A' && !item.leadBySource?.includes('education-loan')) ? 'Pop-up Form' : 'Ads Page',
            subCategory: (extractUtmMedium(item.leadBySource) == 'N/A' && !item.leadBySource?.includes('education-loan')) ? 'Pop-up Form' : 'A1 (Feb 2025)',
            verified: 'Verified',
            fullData: item
          });
        });
      }

      // Process unverified contact form data
      if (unverifiedContactFormResponse.data) {
        unverifiedContactFormResponse.data.forEach((item: any) => {
          allData.push({
            _id: item._id,
            name: item.name || '',
            email: item.email || '',
            'Phone Number': formatPhoneNumber(item.number) || '',
            campaignName: item.leadBySource ? extractUtmMedium(item.leadBySource) : 'Contact Form',
            createdAt: item.createdAt || '',
            status: item.status || '',
            websiteUrl: item.leadBySource || 'Home-page',
            buttonName: (extractUtmMedium(item.leadBySource) == 'N/A' && !item.leadBySource?.includes('education-loan')) ? 'Pop-up Form' : 'Ads Page',
            subCategory: (extractUtmMedium(item.leadBySource) == 'N/A' && !item.leadBySource?.includes('education-loan')) ? 'Pop-up Form' : 'A1 (Feb 2025)',
            verified: 'Unverified',
            fullData: item
          });
        });
      }

      // Process ads form data
      if (adsFormResponse.data) {
        adsFormResponse.data.forEach((item: any) => {
          allData.push({
            _id: item._id,
            name: item.fullName || '',
            email: item.email || '',
            'Phone Number': formatPhoneNumber(item.mobileNumber) || '',
            campaignName: item.websiteUrl ? extractUtmMedium(item.websiteUrl) : 'Ads Form',
            createdAt: item.createdAt || '',
            status: item.status || '',
            websiteUrl: item.websiteUrl || '',
            buttonName: 'Ads Page',
            onClickName: 'Submit Button > Verify OTP',
            subCategory: 'A2 (April 2025)',
            verified: 'Verified',
            fullData: item
          });
        });
      }

      // Process unverified ads form data
      if (unverifiedAdsFormResponse.data) {
        unverifiedAdsFormResponse.data.forEach((item: any) => {
          allData.push({
            _id: item._id,
            name: item.fullName || '',
            email: item.email || '',
            'Phone Number': formatPhoneNumber(item.mobileNumber) || '',
            campaignName: item.websiteUrl ? extractUtmMedium(item.websiteUrl) : 'Ads Form',
            createdAt: item.createdAt || '',
            status: item.status || '',
            websiteUrl: item.websiteUrl || '',
            buttonName: 'Ads Page',
            onClickName: 'Submit Button',
            subCategory: 'A2 (April 2025)',
            verified: 'Unverified',
            fullData: item
          });
        });
      }

      // Process Ads Page data
      if (bankContactFormResponse.data) {
        bankContactFormResponse.data.forEach((item: any) => {
          allData.push({
            _id: item._id,
            name: item.name || '',
            email: item.email || '',
            'Phone Number': formatPhoneNumber(item.number) || '',
            campaignName: item.websiteUrl ? extractUtmMedium(item.websiteUrl) : '',
            createdAt: item.createdAt || '',
            status: item.status || '',
            websiteUrl: item.websiteUrl || '',
            buttonName: 'Ads Page',
            subCategory: 'A2 (April 2025) (Bank Lead Form)',
            verified: 'Verified',
            fullData: item
          });
        });
      }

      // Process unverified Ads Page data
      if (unverifiedBankContactFormResponse.data) {
        unverifiedBankContactFormResponse.data.forEach((item: any) => {
          allData.push({
            _id: item._id,
            name: item.name || '',
            email: item.email || '',
            'Phone Number': formatPhoneNumber(item.number) || '',
            campaignName: item.websiteUrl ? extractUtmMedium(item.websiteUrl) : '',
            createdAt: item.createdAt || '',
            status: item.status || '',
            websiteUrl: item.websiteUrl || '',
            buttonName: 'Ads Page',
            subCategory: 'A2  (April 2025) (Bank Lead Form)',
            verified: 'Unverified',
            fullData: item
          });
        });
      }

      // Process loan application data
      if (loanApplicationResponse.data) {
        loanApplicationResponse.data.forEach((item: any) => {
          allData.push({
            _id: item._id,
            name: item.name || '',
            email: item.email || '',
            'Phone Number': formatPhoneNumber(item.phoneNumber) || '',
            campaignName: 'N/A',
            createdAt: item.createdAt || '',
            status: item.loanDetails?.applicationStatus || '',
            buttonName: 'Loan Application Dashboard',
            verified: 'Verified',
            fullData: item
          });
        });
      }

      // Process loan eligibility data
      if (loanEligibilityResponse.data) {
        loanEligibilityResponse.data.forEach((item: any) => {
          allData.push({
            _id: item._id,
            name: item.name || '',
            email: item.email || '',
            'Phone Number': formatPhoneNumber(item.mobileNumber) || '',
            campaignName: 'N/A',
            createdAt: item.createdAt || '',
            status: item.status || '',
            buttonName: 'Tool Contact Form',
            onClickName: 'calculate button',
            websiteUrl: 'education-loan-eligibility-checker',
            subCategory: 'education-loan-eligibility-checker',
            verified: 'Verified',
            fullData: item
          });
        });
      }

      // Process tool contact form data
      if (toolContactFormResponse.data) {
        toolContactFormResponse.data.forEach((item: any) => {
          allData.push({
            _id: item._id,
            name: item.name || '',
            email: item.email || '',
            'Phone Number': formatPhoneNumber(item.number) || '',
            campaignName: 'N/A',
            createdAt: item.createdAt || '',
            status: item.status || '',
            buttonName: 'Tool Contact Form',
            websiteUrl: item.leadBySource?.split('/')[1] || '',
            subCategory: item.leadBySource?.split('/')[1] || '',
            onClickName: 'calculate button',
            verified: 'Verified',
            fullData: item
          });
        });
      }

      // Set the table data and headers
      setTableData(allData);
      setHeaders([
        'createdAt',
        'Category Name',
        'Sub Category Name',
        'Website Page',
        'Clicked Button Name',
        'Campaign Name',
        'verified',
        'Name',
        'Email',
        'Phone Number',
        'Status',
        // 'Lenders',
        'Applied Services Name',
      ]);
    } catch (error) {
      console.error('Error fetching data:', error);
      toast.error('Failed to fetch data', { style: { marginTop: "80px" } });
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    handleFetchAllData();
  }, []);

  const handleFieldChange = (id: string, field: string, value: any, row: any) => {
    // Create a deep copy of the row to avoid reference issues
    const updatedRow = JSON.parse(JSON.stringify(row));

    // Update the field in the copied row
    if (field === 'applicationStatus' || field === 'status') {
      updatedRow.status = value;
    } else if (field === 'lenders') {
      if (updatedRow.fullData?.loanDetails) {
        updatedRow.fullData.loanDetails.lenders = value;
      } else {
        updatedRow.fullData.lenders = value;
      }
    } else if (field === 'country' || field === 'targetCountry') {
      if (updatedRow.fullData?.loanDetails) {
        updatedRow.fullData.loanDetails.country = value;
      } else {
        updatedRow.fullData.targetCountry = value;
      }
    } else if (field === 'loanType') {
      if (updatedRow.fullData?.loanDetails) {
        updatedRow.fullData.loanDetails.loanType = value;
      } else {
        updatedRow.fullData.loanType = value;
      }
    } else if (field === 'loanAmount') {
      if (updatedRow.fullData?.loanDetails) {
        updatedRow.fullData.loanDetails.loanAmount = value;
      } else {
        updatedRow.fullData.loanAmount = value;
      }
    }

    // Update the selectedRow state if we're in the dialog
    if (dialogOpen && selectedRow && selectedRow._id === row._id) {
      setSelectedRow(updatedRow);
    }

    // Update the table data
    const updatedTableData = tableData.map(item =>
      item._id === row._id ? updatedRow : item
    );
    setTableData(updatedTableData);

    if (row?.buttonName === 'Services') {
      editServiceForm({ serviceId: id, key: field, value }).then((res: any) => {
        handleFetchAllData();
        toast.success(res.data.message, { style: { marginTop: "80px" } });
      }).catch((err: any) =>
        toast.error('Failed to update service form application', { style: { marginTop: "80px" } })
      );
    } else if (row?.buttonName === 'Loan Terms') {
      // Integrate edit loan terms API
      if (row.verified === 'Verified') {
        editLoanTerm({ formId: id, key: field, value }).then((res: any) => {
          handleFetchAllData();
          toast.success(res.data.message, { style: { marginTop: "80px" } });
        }).catch((err: any) =>
          toast.error('Failed to update loan terms', { style: { marginTop: "80px" } })
        );
      } else {
        editUnverifiedLoanTerm({ formId: id, key: field, value }).then((res: any) => {
          handleFetchAllData();
          toast.success(res.data.message, { style: { marginTop: "80px" } });
        }).catch((err: any) =>
          toast.error('Failed to update unverified loan terms', { style: { marginTop: "80px" } })
        );
      }
    } else if (row?.buttonName === 'Ads Page') {
      if (row.verified === 'Verified') {
        editContactForm({ formId: id, key: field, value }).then((res: any) => {
          handleFetchAllData();
          toast.success(res.data.message, { style: { marginTop: "80px" } });
        }).catch((err: any) =>
          toast.error('Failed to update contact form application', { style: { marginTop: "80px" } })
        );
      } else {
        editUnverifiedForm({ formId: id, key: field, value }).then((res: any) => {
          handleFetchAllData();
          toast.success(res.data.message, { style: { marginTop: "80px" } });
        }).catch((err: any) =>
          toast.error('Failed to update unverified contact form', { style: { marginTop: "80px" } })
        );
      }
    } else if (row?.buttonName === 'Loan Application Dashboard') {
      editLoanApplicationForm({ submittedLoanId: id, key: field, value }).then((res: any) => {
        handleFetchAllData();
        toast.success(res.data.message, { style: { marginTop: "80px" } });
      }).catch((err) =>
        toast.error('Failed to update loan application', { style: { marginTop: "80px" } })
      );
    } else if (row?.buttonName === 'Ads Page') {
      if (row.verified === 'Verified') {
        editNewAdsForm({ formId: id, key: field, value }).then((res: any) => {
          handleFetchAllData();
          toast.success(res.data.message, { style: { marginTop: "80px" } });
        }).catch((err: any) =>
          toast.error('Failed to update ads form', { style: { marginTop: "80px" } })
        );
      } else {
        editUnverifiedNewAdsForm({ formId: id, key: field, value }).then((res: any) => {
          handleFetchAllData();
          toast.success(res.data.message, { style: { marginTop: "80px" } });
        }).catch((err: any) =>
          toast.error('Failed to update unverified ads form', { style: { marginTop: "80px" } })
        );
      }
    } else if (row?.buttonName === 'Ads Page') {
      if (row.verified === 'Verified') {
        editBankContactForm({ formId: id, key: field, value }).then((res: any) => {
          handleFetchAllData();
          toast.success(res.data.message, { style: { marginTop: "80px" } });
        }).catch((err: any) =>
          toast.error('Failed to update Ads Page', { style: { marginTop: "80px" } })
        );
      } else {
        editUnverifiedBankContactForm({ formId: id, key: field, value }).then((res: any) => {
          handleFetchAllData();
          toast.success(res.data.message, { style: { marginTop: "80px" } });
        }).catch((err: any) =>
          toast.error('Failed to update unverified Ads Page', { style: { marginTop: "80px" } })
        );
      }
    }
    else if (row?.buttonName === "Tool Contact Form") {
      editCheckLoanEligibilityForm({ formId: id, key: field, value }).then((res: any) => {
        handleFetchAllData();
        toast.success(res.data.message, { style: { marginTop: "80px" } });
      }).catch((err: any) =>
        toast.error('Failed to loan eligibility contact form', { style: { marginTop: "80px" } })
      );
    } else if (row?.buttonName === "Tool Contact Form") {
      editToolContactForm({ formId: id, key: field, value }).then((res: any) => {
        handleFetchAllData();
        toast.success(res.data.message, { style: { marginTop: "80px" } });
      }).catch((err: any) =>
        toast.error('Failed to tool contact form', { style: { marginTop: "80px" } })
      );
    }
    console.log(`${field} changed to ${value}`);
  };

  const parseLoanAmount = (amount: string | number): number => {
    if (!amount) return 0;
    const amountStr = typeof amount === "number" ? amount.toString() : amount;
    const cleanedValue = amountStr.replace("L", "").replace("Cr+", "100");
    return parseFloat(cleanedValue) * (amountStr.includes("Cr+") ? 100 : 1);
  };

  const renderTableHeaders = () =>
    headers.map((header, index) => (
      <TableCell key={index} style={{ fontWeight: 'bold', color: '#B5B7C0' }} >
        {formatColumnHeader(header)}
      </TableCell>
    ));

  const parseDate = (dateStr: any) => {
    if (!dateStr) return null;
    // Parse ISO 8601 format (e.g., "2025-04-20T06:20:20.942Z")
    const parsed = dayjs(dateStr);
    return parsed.isValid() ? parsed : null;
  };

  const getWebsiteUrlIfHasUtm = (urlString: string | undefined) => {
    try {
      const url = new URL(urlString || '');
      return url.searchParams.get('utm_medium') ? urlString : 'N/A';
    } catch {
      return 'N/A';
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

        const rowLender = row.fullData?.lenders || row.fullData?.loanDetails?.lenders || "";
        const matchesLender = !lender || rowLender.includes(lender);

        const rowStatus = row.status || "";
        const matchesStatus = !status || rowStatus.includes(status);

        const rowLoanType = row.fullData?.loanType || row.fullData?.loanDetails?.loanType || "";
        const matchesLoanType = !loanType || rowLoanType.includes(loanType);

        const rowCountry = row.fullData?.country || row.fullData?.loanDetails?.country || row.fullData?.targetCountry || "";
        const matchesCountry = !country || rowCountry.includes(country);

        const matchesVerifiedStatus = !verifiedStatus || row.verified.toLowerCase() === verifiedStatus.toLowerCase();

        const matchesButtonName = !buttonName || row.buttonName === buttonName;

        return (
          isWithinDateRange &&
          matchesLender &&
          matchesStatus &&
          matchesLoanType &&
          matchesCountry &&
          matchesVerifiedStatus &&
          matchesButtonName
        );
      })
      .sort((a, b) => {
        if (order) {
          const aAmount = parseLoanAmount(a.fullData?.loanAmount || a.fullData?.loanDetails?.loanAmount || 0);
          const bAmount = parseLoanAmount(b.fullData?.loanAmount || b.fullData?.loanDetails?.loanAmount || 0);
          return order === "low-high" ? aAmount - bAmount : bAmount - aAmount;
        }
        // Sort by createdAt in descending order (newest first)
        const dateA = parseDate(a.createdAt);
        const dateB = parseDate(b.createdAt);

        if (!dateA) return 1; // Invalid or missing dates go to the end
        if (!dateB) return -1;
        return dateB.valueOf() - dateA.valueOf(); // Newest first (by full timestamp)
      })
      .map((row, rowIndex) => (
        <TableRow key={rowIndex}>
          <TableCell><div className='w-20'>{dayjs(row.createdAt).format('DD/MM/YYYY')}</div></TableCell>
          <TableCell><div className='w-40'>{row.buttonName}</div></TableCell>
          <TableCell>
            <div className='max-w-80 w-full min-w-60 ' title={row.fullData?.subCategory || row.subCategory || 'N/A'}>
              {row.fullData?.subCategory || row.subCategory || 'N/A'}
            </div>
          </TableCell>
          <TableCell>
            <div className='w-[200px]' title={row?.websiteUrl || 'N/A'}>
              {row?.websiteUrl ? (row.websiteUrl.split('/').pop().split("?")[0] || 'Home-page') : (row.fullData?.loanDetails?.websiteUrl ? (row.fullData.loanDetails.websiteUrl.split('/').pop().split("?")[0] || 'Home-page') : 'N/A')}
            </div>
          </TableCell>

          <TableCell>
            <div className='max-w-80 w-full min-w-60 ' title={row.fullData?.onClickName || row.onClickName || 'N/A'}>
              {row.fullData?.onClickName || row.onClickName || 'N/A'}
            </div>
          </TableCell>
          <TableCell>{row.campaignName}</TableCell>
          <TableCell>{row.verified}</TableCell>
          <TableCell>{row.name}</TableCell>
          <TableCell>{row.email}</TableCell>
          <TableCell>{row['Phone Number']}</TableCell>
          <TableCell>
            <select
              value={row.status || ''}
              className='border border-black p-2 rounded-lg bg-neutral-100 w-40'
              onChange={(e) => {
                const id = row.fullData?.loanDetails?._id || row._id;
                const field = row.fullData?.loanDetails ? 'applicationStatus' : 'status';
                handleFieldChange(id, field, e.target.value, row);
              }}
            >
              <option value="" disabled>Select Status</option>
              <option value="submitted">Submitted</option>
              <option value="Application filed">Application Filed</option>
              <option value="Amount Disbursed">Amount Disbursed</option>
              <option value="Rejected">Rejected</option>
            </select>
          </TableCell>

          {/* <TableCell>
            <div className='w-40 truncate' title={row.fullData?.lenders || row.fullData?.loanDetails?.lenders || 'N/A'}>
              {row.fullData?.lenders || row.fullData?.loanDetails?.lenders || 'N/A'}
            </div>
          </TableCell> */}
          <TableCell>
            <div className='w-40 truncate' title={row.fullData?.service || 'N/A'}>
              {row.fullData?.service || 'N/A'}
            </div>
          </TableCell>
          <TableCell>
            <IconButton
              color="primary"
              onClick={() => handleDialogOpen(row)}
              aria-label="view details"
            >
              <VisibilityIcon />
            </IconButton>
          </TableCell>
          <TableCell>
            <div
              className="w-full cursor-pointer hover:underline"
              title={getWebsiteUrlIfHasUtm(row?.websiteUrl)}
              onClick={() => {
                const url = getWebsiteUrlIfHasUtm(row?.websiteUrl);
                if (url !== 'N/A') {
                  navigator.clipboard.writeText(url as string);
                  toast.success('URL copied to clipboard!');
                }
              }}
            >
              {getWebsiteUrlIfHasUtm(row?.websiteUrl)}
            </div>
          </TableCell>
        </TableRow>
      ));

  const renderDetailDialog = () => {
    if (!selectedRow) return null;

    const fullData = selectedRow.fullData;
    const buttonName = selectedRow.buttonName;

    return (
      <Dialog
        open={dialogOpen}
        onClose={handleDialogClose}
        maxWidth="md"
        fullWidth
      >
        <DialogTitle>
          <Typography variant="h6" component="div">
            {selectedRow.name} - {buttonName} Details
          </Typography>
        </DialogTitle>
        <DialogContent dividers>
          <Grid container spacing={2}>
            <Grid item xs={12}>
              <Typography variant="h6" gutterBottom>
                Basic Information
              </Typography>
            </Grid>
            <Grid item xs={6}>
              <Typography variant="subtitle2" color="textSecondary">Name</Typography>
              <Typography variant="body1">{selectedRow.name}</Typography>
            </Grid>
            <Grid item xs={6}>
              <Typography variant="subtitle2" color="textSecondary">Email</Typography>
              <Typography variant="body1">{selectedRow.email}</Typography>
            </Grid>
            <Grid item xs={6}>
              <Typography variant="subtitle2" color="textSecondary">Phone Number</Typography>
              <Typography variant="body1">{selectedRow['Phone Number']}</Typography>
            </Grid>
            <Grid item xs={6}>
              <Typography variant="subtitle2" color="textSecondary">Campaign Name</Typography>
              <Typography variant="body1">{selectedRow.campaignName}</Typography>
            </Grid>
            <Grid item xs={6}>
              <Typography variant="subtitle2" color="textSecondary">Created At</Typography>
              <Typography variant="body1">{dayjs(selectedRow.createdAt).format('DD/MM/YYYY')}</Typography>
            </Grid>
            <Grid item xs={6}>
              <Typography variant="subtitle2" color="textSecondary">Status</Typography>
              <select
                value={selectedRow.status || ''}
                className='border border-black p-2 rounded-lg bg-neutral-100 w-full mt-1'
                onChange={(e) => {
                  const id = fullData?.loanDetails?._id || selectedRow._id;
                  const field = fullData?.loanDetails ? 'applicationStatus' : 'status';
                  handleFieldChange(id, field, e.target.value, selectedRow);
                }}
              >
                <option value="" disabled>Select Status</option>
                <option value="submitted">Submitted</option>
                <option value="Application filed">Application Filed</option>
                <option value="Amount Disbursed">Amount Disbursed</option>
                <option value="Rejected">Rejected</option>
              </select>
            </Grid>
            <Grid item xs={6}>
              <Typography variant="subtitle2" color="textSecondary">Lenders</Typography>
              <select
                value={fullData?.lenders || fullData?.loanDetails?.lenders || ''}
                className='border border-black p-2 rounded-lg bg-neutral-100 w-full mt-1'
                onChange={(e) => {
                  const id = fullData?.loanDetails?._id || selectedRow._id;
                  const field = 'lenders';
                  handleFieldChange(id, field, e.target.value, selectedRow);
                }}
              >
                <option value="" disabled>Select Lender</option>
                {[
                  "Avanse", "Incred", "Credila", "SBI", "Auxilo", "Leap Finance", "ICICI Bank",
                  "Bank of Baroda", "Prodigy Finance", "Axis Bank", "Punjab National Bank", "IDFC",
                  "Tata Capital", "Union Bank", "Propelld", "Others",
                ].map((lender) => (
                  <option key={lender} value={lender}>{lender}</option>
                ))}
              </select>
            </Grid>
            <Grid item xs={6}>
              <Typography variant="subtitle2" color="textSecondary">Country</Typography>
              <select
                value={fullData?.country || fullData?.loanDetails?.country || fullData?.targetCountry || ''}
                className='border border-black p-2 rounded-lg bg-neutral-100 w-full mt-1'
                onChange={(e) => {
                  const id = fullData?.loanDetails?._id || selectedRow._id;
                  const field = fullData?.loanDetails ? 'country' : 'targetCountry';
                  handleFieldChange(id, field, e.target.value, selectedRow);
                }}
              >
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
            </Grid>
            <Grid item xs={6}>
              <Typography variant="subtitle2" color="textSecondary">Loan Type</Typography>
              <select
                value={fullData?.loanType || fullData?.loanDetails?.loanType || ''}
                className='border border-black p-2 rounded-lg bg-neutral-100 w-full mt-1'
                onChange={(e) => {
                  const id = fullData?.loanDetails?._id || selectedRow._id;
                  const field = 'loanType';
                  handleFieldChange(id, field, e.target.value, selectedRow);
                }}
              >
                <option value="" disabled>Select Loan Type</option>
                <option value="Secured Loan">Secured Loan</option>
                <option value="Unsecured Loan">Unsecured Loan</option>
                <option value="Without co-applicant & without collateral">Without co-applicant & without collateral</option>
              </select>
            </Grid>
            <Grid item xs={6}>
              <Typography variant="subtitle2" color="textSecondary">Loan Amount</Typography>
              <select
                value={fullData?.loanAmount || fullData?.loanDetails?.loanAmount || ''}
                className='border border-black p-2 rounded-lg bg-neutral-100 w-full mt-1'
                onChange={(e) => {
                  const id = fullData?.loanDetails?._id || selectedRow._id;
                  const field = 'loanAmount';
                  handleFieldChange(id, field, e.target.value, selectedRow);
                }}
              >
                <option value="" disabled>Select Amount Range</option>
                {["5L", "10L", "15L", "20L", "30L", "50L", "75L", "1Cr+"].map((amount) => (
                  <option key={amount} value={amount}>{amount}</option>
                ))}
              </select>
            </Grid>
            <Grid item xs={6}>
              <Typography variant="subtitle2" color="textSecondary">Verified</Typography>
              <Typography variant="body1">{selectedRow.verified}</Typography>
            </Grid>
            <Grid item xs={6}>
              <Typography variant="subtitle2" color="textSecondary">Form Type</Typography>
              <Typography variant="body1">{buttonName}</Typography>
            </Grid>

            <Grid item xs={12}>
              <Typography variant="h6" gutterBottom sx={{ mt: 2 }}>
                Additional Details
              </Typography>
            </Grid>

            {buttonName === 'Services' && (
              <>
                <Grid item xs={6}>
                  <Typography variant="subtitle2" color="textSecondary">Service</Typography>
                  <Typography variant="body1">{fullData.service || 'N/A'}</Typography>
                </Grid>
              </>
            )}

            {buttonName === 'Loan Terms' && (
              <>
                <Grid item xs={6}>
                  <Typography variant="subtitle2" color="textSecondary">Loan Type</Typography>
                  <Typography variant="body1">{fullData.loanType || 'N/A'}</Typography>
                </Grid>
                <Grid item xs={6}>
                  <Typography variant="subtitle2" color="textSecondary">Website URL</Typography>
                  <Typography variant="body1">{fullData.websiteUrl || 'N/A'}</Typography>
                </Grid>
              </>
            )}

            {buttonName === 'Contact Form' && (
              <>
                <Grid item xs={6}>
                  <Typography variant="subtitle2" color="textSecondary">Price</Typography>
                  <Typography variant="body1">{fullData.price || 'N/A'}</Typography>
                </Grid>
                <Grid item xs={6}>
                  <Typography variant="subtitle2" color="textSecondary">Lead By Source</Typography>
                  <Typography variant="body1">{fullData.leadBySource || 'N/A'}</Typography>
                </Grid>
                <Grid item xs={6}>
                  <Typography variant="subtitle2" color="textSecondary">Where Clicked</Typography>
                  <Typography variant="body1">{fullData.onClickName || 'N/A'}</Typography>
                </Grid>
              </>
            )}

            {buttonName === 'Loan Application' && (
              <>
                <Grid item xs={6}>
                  <Typography variant="subtitle2" color="textSecondary">Profile Picture</Typography>
                  <Typography variant="body1">{fullData.profilePicUrl || 'N/A'}</Typography>
                </Grid>
                <Grid item xs={6}>
                  <Typography variant="subtitle2" color="textSecondary">Active</Typography>
                  <Typography variant="body1">{fullData.active ? 'Yes' : 'No'}</Typography>
                </Grid>
                <Grid item xs={6}>
                  <Typography variant="subtitle2" color="textSecondary">Role</Typography>
                  <Typography variant="body1">{fullData.role || 'N/A'}</Typography>
                </Grid>
                <Grid item xs={6}>
                  <Typography variant="subtitle2" color="textSecondary">Phone Verified</Typography>
                  <Typography variant="body1">{fullData.isPhoneverified ? 'Yes' : 'No'}</Typography>
                </Grid>
                <Grid item xs={6}>
                  <Typography variant="subtitle2" color="textSecondary">Email Verified</Typography>
                  <Typography variant="body1">{fullData.isEmailverified ? 'Yes' : 'No'}</Typography>
                </Grid>
                <Grid item xs={12}>
                  <Typography variant="subtitle1" gutterBottom sx={{ mt: 2 }}>
                    Academic Details
                  </Typography>
                </Grid>
                <Grid item xs={6}>
                  <Typography variant="subtitle2" color="textSecondary">Admission Status</Typography>
                  <Typography variant="body1">{fullData.acadmicDetails?.admissionStatus || 'N/A'}</Typography>
                </Grid>
                <Grid item xs={6}>
                  <Typography variant="subtitle2" color="textSecondary">University</Typography>
                  <Typography variant="body1">{fullData.acadmicDetails?.university || 'N/A'}</Typography>
                </Grid>
                <Grid item xs={6}>
                  <Typography variant="subtitle2" color="textSecondary">Course Type</Typography>
                  <Typography variant="body1">{fullData.acadmicDetails?.courseType || 'N/A'}</Typography>
                </Grid>
                <Grid item xs={6}>
                  <Typography variant="subtitle2" color="textSecondary">Course Name</Typography>
                  <Typography variant="body1">{fullData.acadmicDetails?.courseName || 'N/A'}</Typography>
                </Grid>
              </>
            )}

            {buttonName === 'Loan Eligibility' && (
              <>
                <Grid item xs={6}>
                  <Typography variant="subtitle2" color="textSecondary">Country Code</Typography>
                  <Typography variant="body1">{fullData.countryCode || 'N/A'}</Typography>
                </Grid>
                <Grid item xs={6}>
                  <Typography variant="subtitle2" color="textSecondary">Agree Terms</Typography>
                  <Typography variant="body1">{fullData.agreeTerms ? 'Yes' : 'No'}</Typography>
                </Grid>
                <Grid item xs={6}>
                  <Typography variant="subtitle2" color="textSecondary">Course</Typography>
                  <Typography variant="body1">{fullData.course || 'N/A'}</Typography>
                </Grid>
                <Grid item xs={6}>
                  <Typography variant="subtitle2" color="textSecondary">Intake</Typography>
                  <Typography variant="body1">{fullData.intake || 'N/A'}</Typography>
                </Grid>
                <Grid item xs={6}>
                  <Typography variant="subtitle2" color="textSecondary">University</Typography>
                  <Typography variant="body1">{fullData.university || 'N/A'}</Typography>
                </Grid>
                <Grid item xs={6}>
                  <Typography variant="subtitle2" color="textSecondary">Admission Status</Typography>
                  <Typography variant="body1">{fullData.admissionStatus || 'N/A'}</Typography>
                </Grid>
                <Grid item xs={6}>
                  <Typography variant="subtitle2" color="textSecondary">Loan Tenure</Typography>
                  <Typography variant="body1">{fullData.loanTenure || 'N/A'}</Typography>
                </Grid>
                <Grid item xs={6}>
                  <Typography variant="subtitle2" color="textSecondary">Score</Typography>
                  <Typography variant="body1">{fullData.score || 'N/A'}</Typography>
                </Grid>
                <Grid item xs={6}>
                  <Typography variant="subtitle2" color="textSecondary">Eligibility</Typography>
                  <Typography variant="body1">{fullData.eligibility || 'N/A'}</Typography>
                </Grid>
              </>
            )}

            {buttonName === 'Tool Contact Form' && (
              <>
                <Grid item xs={6}>
                  <Typography variant="subtitle2" color="textSecondary">Lead By Source</Typography>
                  <Typography variant="body1">{fullData.leadBySource || 'N/A'}</Typography>
                </Grid>
              </>
            )}

            {buttonName === 'Ads Form' && (
              <>
                <Grid item xs={6}>
                  <Typography variant="subtitle2" color="textSecondary">Intake</Typography>
                  <Typography variant="body1">{fullData.intake || 'N/A'}</Typography>
                </Grid>
                <Grid item xs={6}>
                  <Typography variant="subtitle2" color="textSecondary">Course Level</Typography>
                  <Typography variant="body1">{fullData.courseLevel || 'N/A'}</Typography>
                </Grid>
                <Grid item xs={6}>
                  <Typography variant="subtitle2" color="textSecondary">Test Taken</Typography>
                  <Typography variant="body1">{fullData.testTaken || 'N/A'}</Typography>
                </Grid>
                <Grid item xs={6}>
                  <Typography variant="subtitle2" color="textSecondary">Website URL</Typography>
                  <Typography variant="body1">{fullData.websiteUrl || 'N/A'}</Typography>
                </Grid>
              </>
            )}

            {buttonName === 'Ads Page' && (
              <>
                <Grid item xs={6}>
                  <Typography variant="subtitle2" color="textSecondary">Website URL</Typography>
                  <Typography variant="body1">{fullData.websiteUrl || 'N/A'}</Typography>
                </Grid>
              </>
            )}
          </Grid>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleDialogClose}>Close</Button>
        </DialogActions>
      </Dialog>
    );
  };

  return (
    <div>
      <div className='px-6'>
        {selectedCategory ? (
          <div className="border border-[#DFE2E6] p-6 rounded-3xl">

            {tableData.length > 0 && (
              <>
                <div className='flex gap-6 mb-10'>
                  <div className="mb-4">
                    <label className="block text-gray-600 mt-2">Category</label>
                    <select
                      className="w-full  border p-2 rounded"
                      value={buttonName}
                      onChange={(e) => setButtonName(e.target.value)}
                    >
                      <option value="" >Select All</option>
                      <option value="Services">Services</option>
                      <option value="Loan Terms">Loan Terms</option>
                      <option value="Ads Page">Ads Page</option>
                      <option value="Loan Application Dashboard">Dashboard Leads</option>
                      <option value="Tool Contact Form">Tool Contact Form</option>
                      <option value="Pop-up Form">Website Pop-up Form</option>
                    </select>
                  </div>
                  <div className="mb-4">
                    <label className="block text-gray-600 mt-2">Verify Status</label>
                    <select
                      className="w-[300px] border p-2 rounded"
                      value={verifiedStatus}
                      onChange={(e) => setVerifiedStatus(e.target.value)}
                    >
                      <option value="">Select All</option>
                      <option value="verified">verified</option>
                      <option value="unverified">unverified</option>
                    </select>
                  </div>
                </div>
                <div className='flex justify-between'>
                  <div className='flex items-start gap-2'>
                    <p className='text-3xl font-semibold'>All Leads</p>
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
                                {["5L", "10L", "15L", "20L", "30L", "50L", "75L", "1Cr+"].map((amt) => (
                                  <option key={amt} value={amt}>{amt}</option>
                                ))}
                              </select>
                              <select className="border p-2 rounded w-1/2" value={amountTo} onChange={(e) => setAmountTo(e.target.value)}>
                                <option value="">To</option>
                                {["5L", "10L", "15L", "20L", "30L", "50L", "75L", "1Cr+"].map((amt) => (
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
                              {["United States", "Canada", "United Kingdom", "Australia", "Ireland", "Germany", "France", "Japan", "Other"].map((country) => (
                                <option key={country} value={country}>{country}</option>
                              ))}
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
                        <TableRow>
                          {renderTableHeaders()}
                          <TableCell style={{ fontWeight: 'bold', color: '#B5B7C0' }}>Actions</TableCell>
                          <TableCell style={{ fontWeight: 'bold', color: '#B5B7C0' }}>Full Website URL</TableCell>
                        </TableRow>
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
      {renderDetailDialog()}
    </div>
  );
};

export default Leads;