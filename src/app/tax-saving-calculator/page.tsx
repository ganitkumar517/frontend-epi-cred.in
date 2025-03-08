'use client'
import { useState } from 'react';
import {
    Box,
    TextField,
    Typography,
    Button,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Paper,
    FormControl,
    RadioGroup,
    FormControlLabel,
    Radio,
} from '@mui/material';

type TaxResults = {
    taxableIncomeBefore: number;
    taxableIncomeAfter: number;
    taxBefore: number;
    taxAfter: number;
    taxSavings: number;
};

export default function TaxCalculator() {
    const [income, setIncome] = useState<number>(0);
    const [deduction, setDeduction] = useState<number>(0);
    const [taxRegime, setTaxRegime] = useState<'old' | 'new'>('old');
    const [results, setResults] = useState<TaxResults | null>(null);

    const calculateTaxOldRegime = (income: number): number => {
        let tax = 0;

        if (income > 1000000) {
            tax += (income - 1000000) * 0.3;
            income = 1000000;
        }
        if (income > 500000) {
            tax += (income - 500000) * 0.2;
            income = 500000;
        }
        if (income > 250000) {
            tax += (income - 250000) * 0.05;
        }

        return tax;
    };

    const calculateTaxNewRegime = (income: number): number => {
        let tax = 0;

        if (income > 1500000) {
            tax += (income - 1500000) * 0.3;
            income = 1500000;
        }
        if (income > 1200000) {
            tax += (income - 1200000) * 0.2;
            income = 1200000;
        }
        if (income > 1000000) {
            tax += (income - 1000000) * 0.15;
            income = 1000000;
        }
        if (income > 700000) {
            tax += (income - 700000) * 0.1;
            income = 700000;
        }
        if (income > 300000) {
            tax += (income - 300000) * 0.05;
        }

        return tax;
    };

    const handleCalculate = (): void => {
        const taxableIncomeBefore = income;
        const taxableIncomeAfter = taxableIncomeBefore - deduction;

        const taxBefore =
            taxRegime === 'old'
                ? calculateTaxOldRegime(taxableIncomeBefore)
                : calculateTaxNewRegime(taxableIncomeBefore);

        const taxAfter =
            taxRegime === 'old'
                ? calculateTaxOldRegime(taxableIncomeAfter)
                : calculateTaxNewRegime(taxableIncomeAfter);

        setResults({
            taxableIncomeBefore,
            taxableIncomeAfter,
            taxBefore,
            taxAfter,
            taxSavings: taxBefore - taxAfter,
        });
    };

    return (
        <div>
            <head>
                <title>Tax Saving Calculator -Maximize Your Savings</title>
                <meta
                    name="description"
                    content="Use our tax-saving calculator to find ways to reduce your tax burden. Get smart financial insights for better planning."
                />
                <meta
                    property="og:title"
                    content="Tax Saving Calculator -Maximize Your Savings"
                />
                <meta property="og:image" content="https://res.cloudinary.com/dydvnnl6r/image/upload/w_320,h_320/tools/our-tools/ru56jofa300126fxdp0i.svg"/>
                <meta
                    property="og:description"
                    content="Use our tax-saving calculator to find ways to reduce your tax burden. Get smart financial insights for better planning."
                />
                <meta property="og:type" content="website" />
                <link rel="canonical" href="https://epicred.in/tax-saving-calculator" />
            </head>
        <Box sx={{ maxWidth: 600, mx: 'auto', mt: 4, p: 2 }}>
            <Typography variant="h4" gutterBottom>
                Tax Saving Calculator
            </Typography>

            <FormControl component="fieldset" sx={{ mb: 2 }}>
                <Typography variant="subtitle1">Select Tax Regime</Typography>
                <RadioGroup
                    row
                    value={taxRegime}
                    onChange={(e) => setTaxRegime(e.target.value as 'old' | 'new')}
                >
                    <FormControlLabel value="old" control={<Radio />} label="Old Regime" />
                    <FormControlLabel value="new" control={<Radio />} label="New Regime" />
                </RadioGroup>
            </FormControl>

            <TextField
                fullWidth
                label="Total Income"
                type="number"
                value={income}
                onChange={(e) => setIncome(parseFloat(e.target.value) || 0)}
                sx={{ mb: 2 }}
            />

            <TextField
                fullWidth
                label="Deductions (Section 80E)"
                type="number"
                value={deduction}
                onChange={(e) => setDeduction(parseFloat(e.target.value) || 0)}
                sx={{ mb: 2 }}
            />

            <Button variant="contained" color="primary" onClick={handleCalculate}>
                Calculate Tax
            </Button>

            {results && (
                <Box sx={{ mt: 4 }}>
                    <Typography variant="h6">Summary of Tax Calculation</Typography>
                    <TableContainer component={Paper} sx={{ mt: 2 }}>
                        <Table>
                            <TableHead>
                                <TableRow>
                                    <TableCell>Particulars</TableCell>
                                    <TableCell align="right">Before Deduction</TableCell>
                                    <TableCell align="right">After Deduction</TableCell>
                                </TableRow>
                            </TableHead>
                            <TableBody>
                                <TableRow>
                                    <TableCell>Taxable Income</TableCell>
                                    <TableCell align="right">₹{results.taxableIncomeBefore.toFixed(2)}</TableCell>
                                    <TableCell align="right">₹{results.taxableIncomeAfter.toFixed(2)}</TableCell>
                                </TableRow>
                                <TableRow>
                                    <TableCell>Total Tax</TableCell>
                                    <TableCell align="right">₹{results.taxBefore.toFixed(2)}</TableCell>
                                    <TableCell align="right">₹{results.taxAfter.toFixed(2)}</TableCell>
                                </TableRow>
                                <TableRow>
                                    <TableCell>Tax Savings</TableCell>
                                    <TableCell align="right" colSpan={2}>
                                        ₹{results.taxSavings.toFixed(2)}
                                    </TableCell>
                                </TableRow>
                            </TableBody>
                        </Table>
                    </TableContainer>
                </Box>
            )}
        </Box>

        </div>
    );
}
