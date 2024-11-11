'use client';
import * as React from 'react';
import { styled } from '@mui/material/styles';
import Paper from '@mui/material/Paper';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell, { tableCellClasses } from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Image from 'next/image';
import NotFoundImage from '../../../../public/icons/no-item-found.svg'
import Loading from '@/app/loading';

const StyledTableCell = styled(TableCell)(({ theme }) => ({
    [`&.${tableCellClasses.head}`]: {
        background: 'linear-gradient(180deg, #390342 0%, #021339 100%)',
        color: theme.palette.common.white,
        zIndex: 2,
        textAlign: 'center',
        minWidth: 300, // Large screen default width
        minHeight: 100,
        '@media (max-width: 1024px)': {
            minWidth: 300,
            minHeight: 100,
        },
        '@media (max-width: 768px)': {
            minWidth: 200, // Small screen adjustments
            minHeight: 100,

        },
        '@media (max-width: 600px)': {
            minWidth: 200, // Mobile view
            minHeight: 100,

        },
    },
    [`&.${tableCellClasses.body}`]: {
        fontSize: 14,
        '@media (max-width: 768px)': {
            fontSize: 12, // Smaller text for mobile/tablets
        },
    },
}));

const StickyFirstColumnHeader = styled(TableCell)(({ theme }) => ({
    position: 'sticky',
    left: 0,
    background: 'linear-gradient(180deg, #390342 0%, #021339 100%)',
    color: theme.palette.common.white,
    zIndex: 3,
    borderRight: '1px solid rgba(255, 255, 255, 0.12)',
    minWidth: 300,
    '@media (max-width: 1024px)': {
        minWidth: 300,
    },
    '@media (max-width: 768px)': {
        minWidth: 200,
    },
    '@media (max-width: 600px)': {
        minWidth: 200,
        position: 'relative'
    },
}));

const StickyFirstColumnBody = styled(TableCell)(({ theme }) => ({
    position: 'sticky',
    left: 0,
    textAlign: 'center',
    backgroundColor: theme.palette.background.default,
    zIndex: 1,
    borderRight: '1px solid rgba(255, 255, 255, 0.12)',
    maxWidth: 300,
    minHeight: 100,
    '@media (max-width: 1024px)': {
        maxWidth: 300,
        minHeight: 100,
    },
    '@media (max-width: 768px)': {
        maxWidth: 200,
        minHeight: 100,
    },
    '@media (max-width: 600px)': {
        maxWidth: 200,
        minHeight: 100,
        position: 'relative'
    },
}));

const StyledTableRow = styled(TableRow)(({ theme }) => ({
    '&:nth-of-type(odd)': {
        backgroundColor: theme.palette.action.hover,
    },
}));

interface BankTable {
    headers: { label: string; key: string }[];
    data: {}[];
    isLoading: boolean;
}

const BankListTable: React.FC<BankTable> = ({ headers, data, isLoading }) => {
    const columns = headers.map(header => ({
        id: header.key,
        label: header.label,
        align: 'center' as 'center',
        maxWidth: 500,
    }));

    return (
        <Paper sx={{ width: '100%' }}>
            {data && data.length > 0 ? (
                <TableContainer
                >
                    <Table
                        stickyHeader
                        aria-label="sticky table"
                    >
                        <TableHead>
                            <TableRow>
                                {columns.map((column, index) => (
                                    <React.Fragment key={column.id}>
                                        {index === 0 ? (
                                            <StickyFirstColumnHeader
                                                align={column.align}
                                                style={{ maxWidth: column.maxWidth }}
                                                className="!font-sarabun"
                                            >
                                                {column.label}
                                            </StickyFirstColumnHeader>
                                        ) : (
                                            <StyledTableCell
                                                align={column.align}
                                                style={{ maxWidth: column.maxWidth }}
                                                className="!font-sarabun"
                                            >
                                                {column.label}
                                            </StyledTableCell>
                                        )}
                                    </React.Fragment>
                                ))}
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {data && data.length > 0 && (
                                data.map((row: any, rowIndex) => (
                                    <StyledTableRow key={rowIndex}>
                                        {headers.map((header, colIndex) => (
                                            colIndex === 0 ? (
                                                <StickyFirstColumnBody key={colIndex} align="center" className='text-start text-lg text-neutral-500 font-semibold border !font-sarabun'>
                                                    {row[header.key]}
                                                </StickyFirstColumnBody>
                                            ) : (
                                                <StyledTableCell key={colIndex} align="justify" className='text-start text-lg text-neutral-500 font-semibold border !font-sarabun'>
                                                    {row[header.key]}
                                                </StyledTableCell>
                                            )
                                        ))}
                                    </StyledTableRow>
                                ))
                            )}
                        </TableBody>
                    </Table>
                </TableContainer>
            ) : isLoading ?
                <div className='relative h-[500px] w-full flex justify-center items-center'>...Loading</div>
                : (
                    <div className='text-center flex flex-col gap-2 justify-center items-center w-full p-10'>
                        <Image src={NotFoundImage} alt='not-found-image' width={300} height={400} />
                        <p className="h-12 font-bold text-4xl mt-6 text-gradient">Nothing to show here</p>
                        <p className='w-full text-center text-xl'>Please select atleast one bank name for comparison</p>
                    </div>
                )
            }
        </Paper>
    );
};

export default BankListTable;
