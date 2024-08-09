'use client';
import React, { useEffect, useState } from 'react';
import MultiSelectBar from '../../utils/MultiSelectBar';
import { bankFeatures, headers, TableData } from './constant';
import BankListTable from './BankListTable';

export const Loan_Comparison: React.FC = () => {
    const [selectedBanks, setSelectedBanks] = useState<string[]>([]);
    const [selectedFeatures, setSelectedFeatures] = useState<string[]>([]);
    const [filteredTableData, setFilteredTableData] = useState<any[]>([]);
    const [banksInIndia, setBankInIndia] = useState<string[]>([]);

    useEffect(() => {
        const fetchBankComparisonData = async () => {
            if (selectedBanks.length === 0) return;

            const params = `names=${selectedBanks.join(',')}`;
            try {
                const response = await fetch(`http://localhost:5000/bank-loan-comparison?${params}`);
                if (!response.ok) {
                    throw new Error('Failed to fetch bank comparison data');
                }
                const data = await response.json();
                setFilteredTableData(data);
            } catch (error) {
                console.error('Error fetching bank comparison data:', error);
            }
        };

        fetchBankComparisonData();
    }, [selectedBanks]);


    useEffect(() => {
        const fetchBankList = async () => {
            try {
                const response = await fetch('http://localhost:5000/bank-list');
                if (!response.ok) {
                    throw new Error('Failed to fetch bank list');
                }
                const data = await response.json();
                setBankInIndia(data);
            } catch (error) {
                console.error('Error fetching bank comparison data:', error);
            }
        }
        fetchBankList()
    }, [])
    return (
        <div id='root'>
            <div className='flex flex-col xl:flex-row gap-12 mx-8'>
                <MultiSelectBar data={banksInIndia} title={'Banks'} setData={setSelectedBanks} />
                {/* <MultiSelectBar data={bankFeatures} title={'Features'} setData={setSelectedFeatures} /> */}
            </div>
            <div className='mt-6'>
                <BankListTable headers={headers} data={filteredTableData || TableData} />
            </div>
        </div>
    );
};

export default Loan_Comparison;
