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

const StyledTableCell = styled(TableCell)(({ theme }) => ({
    [`&.${tableCellClasses.head}`]: {
        background: 'linear-gradient(180deg, #390342 0%, #021339 100%)',
        color: theme.palette.common.white,
        zIndex: 2, // Ensure the sticky header is above other content
    },
    [`&.${tableCellClasses.body}`]: {
        fontSize: 14,
    },
}));

const StickyFirstColumnHeader = styled(TableCell)(({ theme }) => ({
    position: 'sticky',
    left: 0,
    background: 'linear-gradient(180deg, #390342 0%, #021339 100%)', // Ensure the background matches the header color
    color: theme.palette.common.white,
    zIndex: 3, // Make sure it's above other cells
    borderRight: '1px solid rgba(255, 255, 255, 0.12)', // Optional: Add border to match table design
}));

const StickyFirstColumnBody = styled(TableCell)(({ theme }) => ({
    position: 'sticky',
    left: 0,
    backgroundColor: theme.palette.background.default, // Ensure sticky cell's background doesn't change when scrolling
    zIndex: 1, // Lower zIndex for body cells
    borderRight: '1px solid rgba(255, 255, 255, 0.12)', // Optional: Add border to match table design
}));

const StyledTableRow = styled(TableRow)(({ theme }) => ({
    '&:nth-of-type(odd)': {
        backgroundColor: theme.palette.action.hover,
    },
}));

interface BankTable {
    headers: { label: string; key: string }[];
    data: {}[];
}

const BankListTable: React.FC<BankTable> = ({ headers, data }) => {
    const columns = headers.map(header => ({
        id: header.key,
        label: header.label,
        align: 'center' as 'center',
        minWidth: 500,
    }));

    return (
        <Paper sx={{ width: '100%' }}>
            <TableContainer sx={{ maxHeight: 550, position: 'relative' }}>
                <Table stickyHeader aria-label="sticky table">
                    <TableHead>
                        <TableRow>
                            {columns.map((column, index) => (
                                <React.Fragment key={column.id}>
                                    {index === 0 ? (
                                        <StickyFirstColumnHeader
                                            align={column.align}
                                            style={{ minWidth: column.minWidth }}
                                        >
                                            {column.label}
                                        </StickyFirstColumnHeader>
                                    ) : (
                                        <StyledTableCell
                                            align={column.align}
                                            style={{ minWidth: column.minWidth }}
                                        >
                                            {column.label}
                                        </StyledTableCell>
                                    )}
                                </React.Fragment>
                            ))}
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {data && data.length > 0 ? (
                            data?.map((row: any, rowIndex) => (
                                <StyledTableRow key={rowIndex}>
                                    {headers.map((header, colIndex) => (
                                        colIndex === 0 ? (
                                            <StickyFirstColumnBody key={colIndex} align="right" className='text-start text-lg text-neutral-500 font-semibold border'>
                                                {row[header.key]}
                                            </StickyFirstColumnBody>
                                        ) : (
                                            <StyledTableCell key={colIndex} align="right" className='text-start text-lg text-neutral-500 font-semibold border'>
                                                {row[header.key]}
                                            </StyledTableCell>
                                        )
                                    ))}
                                </StyledTableRow>
                            ))
                        ) : (
                            <div className=' h-[500px] text-center'>
                                <p className='w-full text-center'>Select Bank for Comparison</p>
                            </div>
                        )}
                    </TableBody>
                </Table>
            </TableContainer>
        </Paper>
    );
};

export default BankListTable;
