'use client';
import * as React from 'react';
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
        background: 'linear-gradient(180deg, #390342 0%, #021339 100%)', // Apply the gradient background
        color: theme.palette.common.white,
    },
    [`&.${tableCellClasses.body}`]: {
        fontSize: 16,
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

interface Row {
    subject: string;
    credits: string;
    grade: string;
}

interface ExampleTable1Props {
    rows: Row[];
}

const ExampleTable1: React.FC<ExampleTable1Props> = ({ rows }) => {
    return (
        <TableContainer component={Paper}>
            <Table sx={{ minWidth: 600 }} aria-label="customized table">
                <TableHead>
                    <TableRow>
                        <StyledTableCell className='!font-sarabun'>Code Number & Subject</StyledTableCell>
                        <StyledTableCell align="right" className='!font-sarabun'>Credits</StyledTableCell>
                        <StyledTableCell align="right" className='!font-sarabun'>Grade</StyledTableCell>
                    </TableRow>
                </TableHead>
                <TableBody>
                    {rows.map((row, index) => (
                        <StyledTableRow key={index}>
                            <StyledTableCell component="th" scope="row" className='!font-sarabun'>
                                {row.subject}
                            </StyledTableCell>
                            <StyledTableCell align="right" className='!font-sarabun'>{row.credits}</StyledTableCell>
                            <StyledTableCell align="right" className='!font-sarabun'>{row.grade}</StyledTableCell>
                        </StyledTableRow>
                    ))}
                </TableBody>
            </Table>
        </TableContainer>
    );
}

export default ExampleTable1;