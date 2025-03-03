import React, { useState, useEffect, ChangeEvent } from 'react';
import AddIcon from '@mui/icons-material/Add';
import TrashIcon from '@mui/icons-material/Delete';
import { Clear } from '@mui/icons-material';
import { MenuItem, Select } from '@mui/material';

interface Header {
    field: string;
    label: string;
    placeholder?: string;
}



interface GradeTableProps {
    headers: Header[];
    initialData: Record<string, string | number>[];
    onTableDataChange: (data: Record<string, string | number>[]) => void;
    semesterId: number; // Change this from 'string' to 'number'
}

const GradeTable: React.FC<GradeTableProps> = ({ headers, initialData, onTableDataChange, semesterId }) => {
    const [rows, setRows] = useState<Record<string, string | number>[]>(initialData);

    useEffect(() => {
        setRows(initialData);
    }, [initialData]);

    const handleFieldChange = (rowIndex: number, field: string, value: string | number) => {
        const updatedRows = rows.map((row, index) =>
            index === rowIndex ? { ...row, [field]: value || "" } : row // Ensure value is never undefined
        );
        setRows(updatedRows);
        onTableDataChange(updatedRows);
    };

    const handleAddRow = () => {
        const newRow = headers.reduce((acc, header) => {
            acc[header.field] = ""; // Default to empty string or appropriate default value
            return acc;
        }, {} as Record<string, string | number>);

        const updatedRows = [...rows, newRow];
        setRows(updatedRows);
        onTableDataChange(updatedRows);
    };
    const gradingOptions = [
        { label: 'A+', value: 4.0 },
        { label: 'A', value: 4.0 },
        { label: 'A-', value: 3.7 },
        { label: 'AB', value: 3.5 },
        { label: 'B+', value: 3.3 },
        { label: 'B', value: 3.0 },
        { label: 'B-', value: 2.7 },
        { label: 'BC', value: 2.5 },
        { label: 'C+', value: 2.3 },
        { label: 'C', value: 2.0 },
        { label: 'C-', value: 1.7 },
        { label: 'CD', value: 1.5 },
        { label: 'D+', value: 1.3 },
        { label: 'D', value: 1.0 },
        { label: 'D-', value: 0.7 },
        { label: 'F', value: 0.0 },
    ];

    const handleCancel = (rowIndex: number) => {
        if (rows.length > 1) {
            const updatedRows = rows.filter((_, index) => index !== rowIndex);
            setRows(updatedRows);
            onTableDataChange(updatedRows);
        } else {
            const clearedRows = rows.map(row =>
                headers.reduce((acc, header) => {
                    acc[header.field] = '';
                    return acc;
                }, {} as Record<string, string | number>)
            );
            setRows(clearedRows);
            onTableDataChange(clearedRows);
        }
    };

    return (
        <div className=" ">
            <div className="">
                <table className="">
                    <thead>
                        <tr>
                            {headers.map((header, index) => (
                                <th key={index} className="sm:px-1">
                                    <div className=" text-white bg-[#4479CE] rounded-[5px] p-1 text-sm sm:text-xl sm:p-1.5 py-1.5 sm:py-3 !font-sarabun">
                                        {header.label}
                                    </div>
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {rows.map((row, rowIndex) => (
                            <tr key={rowIndex} className="border-b">
                                {headers.map((header, headerIndex) => (
                                    <td key={headerIndex} className="sm:p-1 p-0.5">
                                        <div className={`!font-sarabun rounded-[5px] border-[#4479CE] p-1 sm:p-1.5 text-sm sm:text-xl text-center py-1.5 sm:py-3 border ${headerIndex === 0 ? 'bg-[#4479CE] text-white' : ''}`}>
                                            {headerIndex === 0 ? (
                                                rowIndex + 1
                                            ) : headerIndex !== 3 && headerIndex !== 0 ? (
                                                <input
                                                    type={`${headerIndex === 2 ? "number" : "text"}`}
                                                    value={row[header.field]}
                                                    onChange={(e: ChangeEvent<HTMLInputElement>) => handleFieldChange(rowIndex, header.field, e.target.value)}
                                                    className="w-full rounded-md outline-none"
                                                    placeholder={header.placeholder}
                                                />
                                            ) : headerIndex === 3 ? (
                                                <select
                                                    value={row[header.field] || gradingOptions[0].label}
                                                    onChange={(e: ChangeEvent<HTMLSelectElement>) => handleFieldChange(rowIndex, header.field, e.target.value)}
                                                    className="w-full bg-white outline-none"
                                                    onFocus={(e) => (e.currentTarget.style.borderColor = 'white')}
                                                >
                                                    {gradingOptions.map(option => (
                                                        <option key={option.label} value={option.label} className='!font-sarabun'>
                                                            {option.label}
                                                        </option>
                                                    ))}
                                                </select>) : null}
                                        </div>
                                    </td>
                                ))}
                                <td className="p-1">
                                    <div className=" bg-[#DEE7FB] border border-[#4479CE]  rounded-[5px] sm:p-3 p-1 ">
                                        <button
                                            type="button"
                                            onClick={() => handleCancel(rowIndex)}
                                            className="text-[#4479CE] rounded-xl"
                                        >
                                            <Clear />
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
            <button
                onClick={handleAddRow}
                className={` flex justify-start bg-[#4479CE] text-white p-1 sm:p-2.5 rounded-md m-1 mt-1`}
            >
                <AddIcon />

            </button>
        </div>
    );
};

export default GradeTable;