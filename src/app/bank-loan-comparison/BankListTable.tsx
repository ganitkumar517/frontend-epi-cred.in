'use client'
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
        backgroundColor: '#e34731',
        color: theme.palette.common.white,
    },
    [`&.${tableCellClasses.body}`]: {
        fontSize: 14,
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
}

const BankListTable: React.FC<BankTable> = ({ headers, data }) => {
    const columns = headers.map(header => ({
        id: header.key,
        label: header.label,
        align: 'center',
        minWidth: 400,
    }));

    return (
        <Paper sx={{ width: '100%' }}>
            <TableContainer sx={{ maxHeight: 610 }}>
                <Table stickyHeader aria-label="sticky table">
                    <TableHead >
                        <TableRow >
                            {columns.map((column) => (
                                <StyledTableCell
                                    key={column.id}
                                    align={column.align}
                                    style={{ minWidth: column.minWidth, minHeight: 0 }}
                                // className='text-start'
                                >
                                    {column.label}
                                </StyledTableCell>
                            ))}
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {data && data.length > 0 ? (
                            data?.map((row: any, rowIndex) => (
                                <StyledTableRow key={rowIndex} >
                                    {headers.map((header, colIndex) => (
                                        <StyledTableCell key={colIndex} align="right" className='text-start text-neutral-500 font-semibold border' id='bankList'>
                                            {row[header.key]}
                                        </StyledTableCell>
                                    ))}
                                </StyledTableRow>
                            ))
                        ) :
                            <div className=' h-[500px] text-center'>
                                <p className='w-full text-center'>no data found</p>
                            </div>
                        }
                    </TableBody>
                </Table>
            </TableContainer>
        </Paper>
    );
};

export default BankListTable;
