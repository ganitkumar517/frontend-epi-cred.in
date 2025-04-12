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

        getBankComparison({ names: selectedBanks });

    }, [selectedBanks, getBankComparison]);
    return (
        <div>
            <div className='flex flex-col xl:flex-row gap-12 justify-start lg:mx-8 mt-7'>
                <MultiSelectBar data={banksInIndia} title={'Banks'} setData={setSelectedBanks} />
            </div>
            <div className='mt-6 lg:px-10 px-2'>
                <BankListTable headers={headers} data={bankComparisonData} isLoading={comparisonLoading} />
            </div>
        </div>
    );
};

export default Loan_Comparison;
