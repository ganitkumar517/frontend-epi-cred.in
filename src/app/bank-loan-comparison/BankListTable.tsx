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
        background: 'linear-gradient(180deg, #390342 0%, #021339 100%)',
        color: theme.palette.common.white,
        position: 'sticky',
        top: 0,
        zIndex: 2, // Ensure the sticky header is above other content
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

const StickyTableCell = styled(StyledTableCell)(({ theme }) => ({
    position: 'sticky',
    left: 0,
    zIndex: 1,
    backgroundColor: theme.palette.background.default, // Ensure the sticky cell's background doesn't change when scrolling
}));

interface BankTable {
    headers: { label: string; key: string }[];
    data: {}[];
}

const BankListTable: React.FC<BankTable> = ({ headers, data }) => {
    const columns = headers.map(header => ({
        id: header.key,
        label: header.label,
        align: 'center' as 'center', // Explicitly casting to a valid type
        minWidth: 400,
    }));

    return (
        <Paper sx={{ width: '100%' }}>
            <TableContainer sx={{ maxHeight: 610 }}>
                <Table stickyHeader aria-label="sticky table" >
                    <TableHead >
                        <TableRow >
                            {columns.map((column, index) => (
                                <React.Fragment key={column.id}>
                                    {index === 0 ? (
                                        <StickyTableCell
                                            align={column.align}
                                            style={{ minWidth: column.minWidth, minHeight: 0 }}
                                        >
                                            {column.label}
                                        </StickyTableCell>
                                    ) : (
                                        <StyledTableCell
                                            align={column.align}
                                            style={{ minWidth: column.minWidth, minHeight: 0 }}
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
                                <StyledTableRow key={rowIndex} >
                                    {headers.map((header, colIndex) => (
                                        colIndex === 0 ? (
                                            <StickyTableCell key={colIndex} align="right" className='text-start text-neutral-500 font-semibold border' id='bankList'>
                                                {row[header.key]}
                                            </StickyTableCell>
                                        ) : (
                                            <StyledTableCell key={colIndex} align="right" className='text-start text-neutral-500 font-semibold border' id='bankList'>
                                                {row[header.key]}
                                            </StyledTableCell>
                                        )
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
