"use client";
import React from 'react';
import { styled } from '@mui/material/styles';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell, { tableCellClasses } from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';

const StyledTableCell = styled(TableCell)(({ theme }) => ({
    [`&.${tableCellClasses.head}`]: {
        backgroundColor: theme.palette.grey[200],
        color: theme.palette.common.black,
    },
    [`&.${tableCellClasses.body}`]: {
        fontSize: 14,
    },
}));

const StyledTableRow = styled(TableRow)(({ theme }) => ({
    '&:nth-of-type(odd)': {
        backgroundColor: theme.palette.action.hover,
    },
    '&:last-child td, &:last-child th': {
        border: 0,
    },
}));

const GradingScaleTable: React.FC<{ data: any }> = ({ data }) => {
    return (
        <TableContainer component={Paper}>
            <Table sx={{ minWidth: 450 }} aria-label="customized table">
                <TableHead>
                    <TableRow>
                        {data?.headers?.map((header: any, index: number) => (
                            <StyledTableCell
                                key={index}
                                className='!font-sarabun'
                                align={header?.align === 'right' ? 'right' : 'left'}>
                                {header?.label || 'N/A'}
                            </StyledTableCell>
                        ))}
                    </TableRow>
                </TableHead>
                <TableBody>
                    {data?.data?.map((row: any, index: number) => (
                        <StyledTableRow key={index}>
                            <StyledTableCell component="th" scope="row" className='!font-sarabun'>
                                {row.grade || 'N/A'}
                            </StyledTableCell>
                            <StyledTableCell align="right" className='!font-sarabun'>{row.scale || 'N/A'}</StyledTableCell>
                            <StyledTableCell align="right" className='!font-sarabun'>{row.description || 'N/A'}</StyledTableCell>
                        </StyledTableRow>
                    ))}
                </TableBody>
            </Table>
        </TableContainer>
    );
}

export default GradingScaleTable;