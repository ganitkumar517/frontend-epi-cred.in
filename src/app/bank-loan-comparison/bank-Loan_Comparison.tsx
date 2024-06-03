import React from 'react'
import MultiSelectBar from '../../utils/MultiSelectBar'
import { banksInIndia, bankFeatures, headers, TableData } from './constant';
import BankListTable from './BankListTable';

export const Loan_Comparison: React.FC = () => {
    return (
        <div id='root'>
            <h1 className='text-start font-bold text-3xl mb-4'>Loan Comparison</h1>
            <div className='flex flex-col xl:flex-row'>
                <MultiSelectBar data={banksInIndia} title={"Banks"} />
                <MultiSelectBar data={bankFeatures} title={"Features"} />
            </div>
            <div>
                <BankListTable headers={headers} data={TableData} />
            </div>
        </div>
    )
}
export default Loan_Comparison