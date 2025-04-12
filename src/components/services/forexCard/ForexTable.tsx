import React from 'react';
import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper } from '@mui/material';

const ForexTable = () => {

  const tableData = [
    {
      detail: 'Provider',
      niyoGlobal: 'GoNiyo (with Equitas Bank)',
      wsfx: 'WSFX',
      hdfc: 'HDFC Bank',
      icici: 'ICICI Bank',
    },
    {
      detail: 'Supported Currencies',
      niyoGlobal: '100+ currencies across 150+ countries',
      wsfx: '14 currencies (USD, EUR, GBP, AED, AUD, CAD, etc.)',
      hdfc: '22 currencies (USD, EUR, GBP, AUD, CAD, SGD, etc.)',
      icici: 'Multiple currencies (USD, EUR, GBP, SGD, etc.)',
    },
    {
      detail: 'Card Type',
      niyoGlobal: 'VISA Platinum Debit',
      wsfx: 'VISA Debit',
      hdfc: 'VISA Multicurrency Card',
      icici: 'VISA Multicurrency Card',
    },
    {
      detail: 'Currency Converter',
      niyoGlobal: 'In-app currency converter available',
      wsfx: 'No',
      hdfc: 'Yes (Online Tracking)',
      icici: 'No',
    },
    {
      detail: 'Account Opening Process',
      niyoGlobal: '100% Digital, Instant Account Opening',
      wsfx: 'Manual Process via WSFX Team',
      hdfc: 'Online via HDFC website',
      icici: 'Online via ICICI website with Video-KYC',
    },
    {
      detail: 'Special Features',
      niyoGlobal: 'Free ISIC Card for Students (worth ₹999), Lounge Access',
      wsfx: 'App-Enabled, Chip & PIN Security, Fraud Protection',
      hdfc: 'Contactless Payments, Free Insurance up to ₹5,00,000',
      icici: 'Free ISIC, Insurance, Concierge, Baggage and Courier Discounts',
    },
    {
      detail: 'Mobile App Availability',
      niyoGlobal: 'Yes (24x7 In-app support, Offers, ATM locator)',
      wsfx: 'Yes (Reload, Encashment, Fraud Protection)',
      hdfc: 'Yes (Card Tracking, Account Management)',
      icici: 'Yes (Real-time tracking, Offers)',
    },
    {
      detail: 'Joining Fee',
      niyoGlobal: '₹0',
      wsfx: '₹200 + GST',
      hdfc: '₹500 + GST',
      icici: '₹499 + GST',
    },
    {
      detail: 'Annual Fee',
      niyoGlobal: '₹0',
      wsfx: '₹0',
      hdfc: '₹0',
      icici: '₹199 + GST',
    },
    {
      detail: 'Account Loading Fee',
      niyoGlobal: '₹0',
      wsfx: '₹100 + GST',
      hdfc: '₹75 + GST',
      icici: '₹100 + GST',
    },
    {
      detail: 'Cross-Currency Markup',
      niyoGlobal: '0%',
      wsfx: '3% + GST',
      hdfc: '2% + GST',
      icici: '3.5% + GST',
    },
    {
      detail: 'Transaction Fee (POS/Online)',
      niyoGlobal: '₹0',
      wsfx: '₹0',
      hdfc: '₹0',
      icici: '₹0',
    },
    {
      detail: 'In-Activity Fees',
      niyoGlobal: '₹0',
      wsfx: 'USD 5 / 180 days',
      hdfc: 'None',
      icici: 'USD 5 / 180 days',
    },
    {
      detail: 'International ATM Withdrawal Fee',
      niyoGlobal: '₹100 + GST per withdrawal',
      wsfx: 'Varies by country',
      hdfc: 'Varies by country',
      icici: 'Varies by country',
    },
    {
      detail: 'Reissue of Lost/Stolen/Damaged Card',
      niyoGlobal: '₹250 + GST (₹250 for India, $20 for International)',
      wsfx: '$2 (India), $20 (International)',
      hdfc: '₹100 + GST',
      icici: '$3 (India), $20 (International)',
    },
    {
      detail: 'Exchange Rate for Transactions',
      niyoGlobal: 'Real-time based on Visa rates',
      wsfx: 'Real-time VISA exchange rates',
      hdfc: 'Real-time based on Visa rates',
      icici: 'Real-time based on Visa rates',
    },
    {
      detail: 'Minimum Loading Requirement',
      niyoGlobal: '₹1,000 to activate all features',
      wsfx: 'Varies as per currency amount loaded',
      hdfc: 'No minimum loading',
      icici: '₹5,000 minimum load for activation',
    },
    {
      detail: 'Free Lounge Access',
      niyoGlobal: 'Yes (With certain variants of Niyo Global Card)',
      wsfx: 'No',
      hdfc: 'No',
      icici: 'No',
    },
    {
      detail: 'Insurance Coverage',
      niyoGlobal: 'None',
      wsfx: 'No',
      hdfc: 'Complimentary Insurance Cover up to ₹5,00,000',
      icici: '₹1,600 worth of insurance coverage',
    },
    {
      detail: 'Complimentary Services',
      niyoGlobal: 'ISIC Membership for students',
      wsfx: '24/7 Customer Support, Instant reload and encashment',
      hdfc: '24/7 Concierge Services',
      icici: 'Personal Concierge, DHL courier discounts, excess baggage',
    },
    {
      detail: 'Reload Fee',
      niyoGlobal: '₹0',
      wsfx: '₹100 + GST per reload',
      hdfc: '₹75 + GST per reload',
      icici: '₹100 + GST per reload',
    },
    {
      detail: 'Emergency Cash Assistance',
      niyoGlobal: 'No',
      wsfx: 'No',
      hdfc: 'Yes (up to a certain limit)',
      icici: 'Yes (Available for emergencies abroad)',
    },
    {
      detail: 'Customer Support',
      niyoGlobal: '24/7 In-app Support',
      wsfx: '24/7 Customer Service Support',
      hdfc: '24/7 Concierge Services',
      icici: '24/7 Concierge Services',
    },
    {
      detail: 'Fraud Protection',
      niyoGlobal: 'Enhanced card controls, PIN-based security',
      wsfx: 'Chip and PIN for enhanced security',
      hdfc: 'Contactless Security, SMS and Email Alerts',
      icici: 'Chip and PIN for enhanced security',
    },
    {
      detail: 'Lost Card Protection',
      niyoGlobal: 'Yes, with ₹250 charge for replacement',
      wsfx: 'Yes, with fee for reissue',
      hdfc: 'Yes, with ₹100 + GST reissue fee',
      icici: 'Yes, with $3 (India), $20 (International)',
    },
    {
      detail: 'Base Currency',
      niyoGlobal: 'INR',
      wsfx: 'Multi-currency (14 currencies)',
      hdfc: 'Multi-currency (22 currencies)',
      icici: 'Multi-currency',
    },
    {
      detail: 'Interest on Balance',
      niyoGlobal: 'Up to 5% Interest on INR balance in Niyo Savings Account',
      wsfx: 'No',
      hdfc: 'No',
      icici: 'No',
    },
    {
      detail: 'Additional Discounts',
      niyoGlobal: 'No',
      wsfx: 'No',
      hdfc: 'Yes, on international insurance, travel bookings, etc.',
      icici: '40% discount on excess baggage, 20% on courier services by DHL',
    },
    {
      detail: 'How to Apply',
      niyoGlobal: 'Fill online form, upload docs, get card in 3-4 days',
      wsfx: 'Contact WSFX team, confirm currency, upload docs, get card',
      hdfc: 'Apply via HDFC website, upload docs, get card in a week',
      icici: 'Apply via ICICI website, complete video KYC, get card in a week',
    },
    {
      detail: 'Documents Required for Application',
      niyoGlobal: 'Passport, Aadhar Card, PAN Card, Applicant Selfie',
      wsfx: 'Passport, Aadhar Card, PAN Card, Air Ticket/Visa',
      hdfc: 'Passport, Aadhar Card, PAN Card, Flight Ticket/Visa',
      icici: 'Passport, Aadhar Card, PAN Card, Flight Ticket/Visa',
    },
    {
      detail: 'Referral Code',
      niyoGlobal: 'Yes (Referral Code MCCA100 for ₹100 cashback)',
      wsfx: 'No',
      hdfc: 'No',
      icici: 'No',
    },
  ];

  return (
    <div className='flex flex-col justify-center items-center pt-8 py-20'>
      <div className=' py-6 md:py-10 text-center'>
      <h2 className='text-2xl md:text-3xl text-[#3A3A3A] font-bold '>
        Our Trusted <span className='text-gradient'>Forex Card Partners</span>
      </h2>
      <p className='md:text-xl text-base text-[#3A3A3A] pt-2'>Partnering with Leading Global Brands to Offer You the Best Forex Card Options</p>
        
      </div>
      <div
        className='w-full lg:w-[976px] overflow-x-auto'
        style={{
          margin: '0 auto',
          padding: '3px',
          boxShadow: '0px 4px 32px 0px #4479CE3D',
          borderRadius: '8px',
        }}
      >
        {/* <TableContainer component={Paper} className='p-2'> */}
        <TableContainer sx={{ maxHeight: 640 }}>
          <Table stickyHeader aria-label="sticky table">
            <TableHead>
              <TableRow style={{ backgroundColor: '#02347D !important' }}>
                <TableCell
                  style={{
                    color: 'white',
                    fontWeight: 'bold',
                    minWidth: '150px',
                    backgroundColor: '#02347D'
                  }}
                >
                  Details
                </TableCell>
                <TableCell style={{ color: 'white', backgroundColor: '#02347D', fontWeight: 'bold' }}>
                  Niyo Global
                </TableCell>
                <TableCell style={{ color: 'white', backgroundColor: '#02347D', fontWeight: 'bold' }}>
                  WSFX Smart Currency Card
                </TableCell>
                <TableCell style={{ color: 'white', backgroundColor: '#02347D', fontWeight: 'bold' }}>
                  HDFC Bank ForexPlus Card
                </TableCell>
                <TableCell style={{ color: 'white', backgroundColor: '#02347D', fontWeight: 'bold' }}>
                  ICICI Bank Forex Card
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {tableData.map((row, index) => {
                const isEvenRow = index % 2 === 0;
                const rowBgColor = isEvenRow ? '#FDEEFF' : '#F7FAFF';
                const textColor = isEvenRow ? '#bc00dc' : '#366dc4';

                return (
                  <TableRow
                    key={row.detail}
                    style={{
                      backgroundColor: rowBgColor,
                      borderBottom: '4px solid white',
                    }}
                  >
                    <TableCell style={{ color: '#02347D', fontWeight: 'bold' }}>
                      {row.detail}
                    </TableCell>
                    <TableCell style={{ color: textColor }}>
                      {row.niyoGlobal}
                    </TableCell>
                    <TableCell style={{ color: textColor }}>
                      {row.wsfx}
                    </TableCell>
                    <TableCell style={{ color: textColor }}>
                      {row.hdfc}
                    </TableCell>
                    <TableCell style={{ color: textColor }}>
                      {row.icici}
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </TableContainer>
      </div>
    </div>
  );
};

export default ForexTable;
