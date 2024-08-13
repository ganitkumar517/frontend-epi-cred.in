'use client'
import Image from 'next/image'
import React, { useState, useEffect } from 'react';
import LeftBanner from '../../../public/currency-converter-left-icon.svg'
import RightBanner from '../../../public/currency-converter-right-icon.svg'
import { TextField, MenuItem, Button, Container, Box, Select } from '@mui/material';
import { currencies } from './constant';
import InfoIcon from '@mui/icons-material/Info';
import ExchangeIcon from '../../../public/Exchange.svg'
import Banner from './Banner';

const BASE_URL = "http://localhost:5000/currency-converter";

export default function CurrencyConverter() {
    const [currentCurrency, setCurrentCurrency] = useState('INR');
    const [selectedCurrency, setSelectedCurrency] = useState('USD');
    const [amount, setAmount] = useState(1);
    const [conversionResult, setConversionResult] = useState('');

    const changeCurrencyHandle = () => {
        const temp = currentCurrency;
        setCurrentCurrency(selectedCurrency)
        setSelectedCurrency(temp);
    }

    const handleConvert = async (event: any) => { // Corrected destructuring
        event.preventDefault();
        if (!currentCurrency || !selectedCurrency || !amount) return;

        const URL = `${BASE_URL}?from=${currentCurrency}&to=${selectedCurrency}&amount=${amount}`;

        try {
            let response = await fetch(URL);
            if (response.ok) {
                let data = await response.json();
                let finalAmount = data.convertedAmount;
                setConversionResult(`${amount} ${currentCurrency} = ${finalAmount} ${selectedCurrency}`);
            } else {
                setConversionResult('Error fetching exchange rate');
            }
        } catch (error) {
            console.error("Error fetching exchange rate:", error);
            setConversionResult('Error fetching exchange rate');
        }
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
            
            <div className='px-20   '>
                <div className=' py-20 px-7  bg-[#FFFFFF] rounded-xl shadow-current' >
                    <form onSubmit={handleConvert}>
                        <div className='flex justify-between items-center gap-10'>
                            <div className='w-full text-start'>
                                <label>From</label>
                                <Select
                                    id="outlined-select-currency"
                                    value={currentCurrency}
                                    onChange={(e) => setCurrentCurrency(e.target.value)}
                                    fullWidth
                                    variant="outlined"
                                    sx={{ border: 'solid #4479CE 1px', outline: 'none', borderRadius: '10px' }}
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
                                <label>To</label>
                                <Select
                                    id="outlined-select-currency"
                                    value={selectedCurrency}
                                    onChange={(e) => setSelectedCurrency(e.target.value)}
                                    fullWidth
                                    variant="outlined"
                                    sx={{ border: 'solid #4479CE 1px', outline: 'none', borderRadius: '10px' }}
                                >
                                    {currencies.map(renderMenuItem)}
                                </Select>
                            </div>
                            <div className='w-full text-start'>
                                <label>Amount</label>
                                <TextField
                                    value={amount}
                                    onChange={(e) => setAmount(e.target.value)}
                                    fullWidth
                                    variant="outlined"
                                    type="number"
                                    placeholder='Enter amount'
                                    sx={{ border: 'solid #4479CE 1px', outline: 'none', borderRadius: '10px' }}
                                />
                            </div>
                        </div>
                        <div className='text-base text-start mb-2 h-20 flex items-center'>
                            {conversionResult && <div className='text-lg font-bold'>{conversionResult}</div>}
                        </div>
                        <div className='flex justify-between text-sm mt-4'>
                            <div>
                                <div className='flex items-center gap-2'>
                                    <InfoIcon className='text-[#4479CE]' />
                                    <span>We use live exchange rates for conversion. These rates may change from time to time.</span>
                                </div>
                            </div>
                            <Button type="submit" variant="contained" color="primary" className='shin bg-custom-effect p-2 w-[180px] rounded-10  text-white font-bold wow animate__animated animate__fadeInUp hover:scale-105 transition-custom'>
                                Convert Value
                            </Button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    )
}
