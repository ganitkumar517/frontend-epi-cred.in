'use client';
import React, { useEffect, useState } from 'react';
import { bankFeatures, headers, TableData } from './constant';
import BankListTable from './BankListTable';
import MultiSelectBar from '@/utils/MultiSelectBar';
import { useGetBankComparisonMutation, useGetBankListQuery } from '@/store/api/toolsApi';

export const Loan_Comparison: React.FC = () => {
    const [selectedBanks, setSelectedBanks] = useState<string[]>([]);
    const { data: banksInIndia = [], isLoading: bankListLoading } = useGetBankListQuery(null);
    const [getBankComparison, { data: bankComparisonData, isLoading: comparisonLoading }] = useGetBankComparisonMutation();

    useEffect(() => {
        if (selectedBanks.length > 0) {
            getBankComparison({ names: selectedBanks });
        }
    }, [selectedBanks, getBankComparison]);

    return (
        <div id='root'>
            <div className='flex flex-col xl:flex-row gap-12 justify-start lg:mx-8'>
                <MultiSelectBar data={banksInIndia} title={'Banks'} setData={setSelectedBanks} />
            </div>
            <div className='mt-6'>
                <BankListTable headers={headers} data={bankComparisonData} />
            </div>
        </div>
    );
};

export default Loan_Comparison;
