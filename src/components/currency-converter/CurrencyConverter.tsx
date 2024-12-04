'use client'
import Image from 'next/image'
import React, { useState, useEffect } from 'react';
import { TextField, MenuItem, Button, Container, Box, Select } from '@mui/material';
import { currencies } from './constant';
import InfoIcon from '@mui/icons-material/Info';
import ExchangeIcon from '../../../public/Exchange.svg'
import { useLazyConvertCurrencyQuery } from '@/store/api/toolsApi';


export default function CurrencyConverter() {
    const [currentCurrency, setCurrentCurrency] = useState('INR');
    const [selectedCurrency, setSelectedCurrency] = useState('USD');
    const [amount, setAmount] = useState(1);
    // const [conversionResult, setConversionResult] = useState('');
    const [fetchConversionResult, { data: conversionResult, error, isLoading }] = useLazyConvertCurrencyQuery();

    const changeCurrencyHandle = () => {
        const temp = currentCurrency;
        setCurrentCurrency(selectedCurrency)
        setSelectedCurrency(temp);
    }

    const handleConvert = async (event: any) => { // Corrected destructuring
        event.preventDefault();
        if (!currentCurrency || !selectedCurrency || !amount) return;
        fetchConversionResult({
            from: currentCurrency,
            to: selectedCurrency,
            amount: amount,
        });
    };

    const renderMenuItem = (currency: any) => ( // Adjusted function parameter
        <MenuItem key={currency.code} value={currency.code} className='flex'>
            <img
                src={`https://flagsapi.com/${currency.code
                    .substring(0, 2)
                    .toUpperCase()}/flat/24.png`}
                alt={`${currency.name} flag`}
                style={{ marginRight: "10px", width: "24px", height: "24px" }}
            />
            {currency.name}
        </MenuItem>
    );


    return (
        <div className='mt-8'>

            <div className='md:px-20 px-6  '>
                <div className=' py-20 px-7  bg-[#FFFFFF] rounded-xl ' style={{ boxShadow: '4px 4px 48px 6px #407BFF29' }} >
                    <form onSubmit={handleConvert}>
                        <div className='flex lg:flex-row flex-col lg:justify-between justify-center items-center md:gap-10 gap-4'>
                            <div className='w-full text-start'>
                                <label id="currency-select-label">From</label>
                                <Select
                                    labelId="currency-select-label"
                                    id="outlined-select-currency"
                                    value={currentCurrency}
                                    onChange={(e: any) => setCurrentCurrency(e.target.value)}
                                    fullWidth
                                    variant="outlined"
                                    sx={{ borderRadius: '10px' }}
                                >
                                    {currencies.map(renderMenuItem)}
                                </Select>
                            </div>
                            <div className='flex items-end h-[85px]'>
                                <div className='cursor-pointer border border-gray-300 rounded-full w-14 h-14 p-2 flex justify-center items-center' onClick={changeCurrencyHandle}  >
                                    <Image src={ExchangeIcon} alt="Exchange Icon" />
                                </div>
                            </div>
                            <div className='w-full text-start'>
                                <label id="to-currency-select-label">To</label>
                                <Select
                                    labelId="to-currency-select-label"
                                    id="outlined-select-currency"
                                    value={selectedCurrency}
                                    onChange={(e: any) => setSelectedCurrency(e.target.value)}
                                    fullWidth
                                    sx={{ borderRadius: '10px' }}
                                >
                                    {currencies.map(renderMenuItem)}
                                </Select>
                            </div>
                            <div className='w-full text-start'>
                                <label>Amount</label>
                                <TextField
                                    value={amount}
                                    onChange={(e: any) => setAmount(e.target.value)}
                                    fullWidth
                                    variant="outlined"
                                    type="number"
                                    placeholder='Enter amount'
                                    sx={{ borderRadius: '10px !important' }}
                                />
                            </div>
                        </div>
                        <div className='lg:text-base text-sm lg:text-start text-center mb-2 h-20 flex items-center'>
                            {conversionResult && <div className='text-lg font-bold'>{conversionResult?.convertedAmount + " " + conversionResult?.to}</div>}
                        </div>
                        <div className='flex lg:flex-row flex-col lg:justify-between justify-center items-center text-xs md:text-sm mt-4 gap-6'>

                            <div className='flex items-center gap-2 lg:order-1 order-2'>
                                <InfoIcon className='text-[#4479CE]' />
                                <span>We use live exchange rates for conversion. These rates may change from time to time.</span>
                            </div>

                            <Button type="submit" variant="contained" color="primary" className='shin bg-custom-effect lg:order-2 order-1 p-2 w-[180px] rounded-10  text-white font-bold   hover:scale-105 transition-custom'>
                                Convert Value
                            </Button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    )
}
