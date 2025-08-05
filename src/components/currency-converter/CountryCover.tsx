import Image from 'next/image'
import React from 'react'
import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper } from '@mui/material';

const CountryCover = () => {

    const tableData = [
        {
            country: "United States",
            currency: "United States Dollar"
        },
        {
            country: "European Union",
            currency: "Euro"
        },
        {
            country: "Japan",
            currency: "Japanese Yen"
        },
        {
            country: "United Kingdom",
            currency: "British Pound"
        },
        {
            country: "Australia",
            currency: "Australian Dollar"
        },
        {
            country: "Canada",
            currency: "Canadian Dollar"
        },
        {
            country: "Switzerland",
            currency: "Swiss Franc"
        },
        {
            country: "China",
            currency: "Chinese Yuan"
        },
        {
            country: "Sweden",
            currency: "Swedish Krona"
        },
        {
            country: "New Zealand",
            currency: "New Zealand Dollar"
        },
        {
            country: "Mexico",
            currency: "Mexican Peso"
        },
        {
            country: "Singapore",
            currency: "Singapore Dollar"
        },
        {
            country: "Hong Kong",
            currency: "Hong Kong Dollar"
        },
        {
            country: "Norway",
            currency: "Norwegian Krone"
        },
        {
            country: "South Korea",
            currency: "South Korean Won"
        },
        {
            country: "Turkey",
            currency: "Turkish Lira"
        },
        {
            country: "Russia",
            currency: "Russian Ruble"
        },
        {
            country: "India",
            currency: "Indian Rupee"
        },
        {
            country: "Brazil",
            currency: "Brazilian Real"
        },
        {
            country: "South Africa",
            currency: "South African Rand"
        },
        {
            country: "Denmark",
            currency: "Danish Krone"
        },
        {
            country: "Poland",
            currency: "Polish Zloty"
        },
        {
            country: "Taiwan",
            currency: "New Taiwan Dollar"
        },
        {
            country: "Thailand",
            currency: "Thai Baht"
        },
        {
            country: "Malaysia",
            currency: "Malaysian Ringgit"
        },
        {
            country: "Indonesia",
            currency: "Indonesian Rupiah"
        },
        {
            country: "Czech Republic",
            currency: "Czech Koruna"
        },
        {
            country: "Hungary",
            currency: "Hungarian Forint"
        },
        {
            country: "Israel",
            currency: "Israeli New Shekel"
        },
        {
            country: "Chile",
            currency: "Chilean Peso"
        },
        {
            country: "Philippines",
            currency: "Philippine Peso"
        },
        {
            country: "UAE",
            currency: "UAE Dirham"
        },
        {
            country: "Colombia",
            currency: "Colombian Peso"
        },
        {
            country: "Saudi Arabia",
            currency: "Saudi Riyal"
        },
        {
            country: "Romania",
            currency: "Romanian Leu"
        },
        {
            country: "Bulgaria",
            currency: "Bulgarian Lev"
        },
        {
            country: "Croatia",
            currency: "Croatian Kuna"
        },
        {
            country: "Iceland",
            currency: "Icelandic Krona"
        },
        {
            country: "Nigeria",
            currency: "Nigerian Naira"
        },
        {
            country: "Peru",
            currency: "Peruvian Sol"
        },
        {
            country: "Pakistan",
            currency: "Pakistani Rupee"
        },
        {
            country: "Ukraine",
            currency: "Ukrainian Hryvnia"
        },
        {
            country: "Vietnam",
            currency: "Vietnamese Dong"
        },
        {
            country: "Bangladesh",
            currency: "Bangladeshi Taka"
        },
        {
            country: "Sri Lanka",
            currency: "Sri Lankan Rupee"
        },
        {
            country: "Morocco",
            currency: "Moroccan Dirhams"
        },
        {
            country: "Kenya",
            currency: "Kenyan Shilling"
        },
        {
            country: "Bahrain",
            currency: "Bahraini Dinar"
        }
    ]


    return (
        <div className='flex flex-col gap-6 '>
            <h2 className="md:text-xl lg:text-2xl text-base  font-bold text-center">
                How many Countries  <span className="text-gradient">Currency converter covers?  </span>
            </h2>
            <p className="md:text-sm text-xs  font-light">
                Here are the list of the Countries and their Currencies below,
            </p>
            <div className=" overflow-auto max-w-[1280px] mx-auto  w-full">
                <TableContainer component={Paper} className='!rounded-none'>
                    <Table sx={{ minWidth: 650 }} aria-label="loan comparison table">
                        <TableHead>
                            <TableRow
                                sx={{ backgroundColor: "#640075", border: "1px solid black" }}
                            >
                                {["Factor", "Why It Matters"].map((header, index) => (
                                    <TableCell
                                        key={index}
                                        sx={{
                                            color: "#fff",
                                            fontWeight: "bold",
                                            border: "1px solid black",
                                            textAlign: "center"
                                        }}
                                        className="w-1/2 md:text-sm text-xs"
                                    >
                                        {header}
                                    </TableCell>
                                ))}
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {tableData.map((row, index) => (
                                <TableRow
                                    key={index}
                                    sx={{
                                        backgroundColor: index % 2 === 0 ? "#FFFFFF" : "#EFE5FF",
                                    }}
                                >
                                    <TableCell
                                        sx={{ fontWeight: "bold", border: "1px solid black" }} className='md:text-sm text-xs'
                                    >
                                        {row.country}
                                    </TableCell>
                                    <TableCell sx={{ border: "1px solid black" }} className='md:text-sm text-xs'>
                                        {row.currency}
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>
            </div>
        </div>
    );
};

export default CountryCover;
