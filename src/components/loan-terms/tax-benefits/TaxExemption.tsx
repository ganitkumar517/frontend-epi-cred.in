import React from "react";
import {
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Paper,
} from "@mui/material";

const TaxExemption = () => {

    return (
        <div className="flex flex-col gap-6 justify-center px-4 md:px-10 lg:px-20  ">
            <h2 className="md:text-xl lg:text-2xl text-base   font-bold text-center">
                Tax Exemption Limits
                <span className="text-gradient"> Under Section 80E</span>
            </h2>
            <p className="md:text-sm text-xs  font-light">
                The most notable aspect of Section 80E is that there is no upper limit on the amount you can claim as a deduction for the interest paid on an education loan. While most tax-saving sections like 80C have fixed limits, Section 80E offers unlimited tax savings on interest, provided the loan is from a recognized financial institution or approved charitable institution.
            </p>
            <p className="md:text-sm text-xs  font-light">
                However, only the interest component, not the principal, qualifies for deduction under this section. This makes Section 80E a key tax-saving provision for education loans.
            </p>
            <h2 className="md:text-xl lg:text-2xl text-base  mt-6  font-bold text-center">
                Duration of Tax Deduction
                <span className="text-gradient"> Under Section 80E</span>
            </h2>
            <p className="md:text-sm text-xs  font-light">
                Tax deductions under Section 80E are applicable for a maximum of 8 years starting from the year in which you begin repaying the loan. If the loan is repaid earlier, the deductions stop accordingly.
            </p>
            <p className="md:text-sm text-xs  font-light">
                For instance, if you repay the loan within 5 years, you will have deductions for 5 years only. However, if you have a repayment period of 10 years, you will only have deductions for the first 8 years.
            </p>
        </div>
    );
};

export default TaxExemption;