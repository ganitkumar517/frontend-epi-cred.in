'use client'
import * as React from 'react';
import { styled } from '@mui/material/styles';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell, { tableCellClasses } from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';

// Styled components
const StyledTableCell = styled(TableCell)(({ theme }) => ({
    [`&.${tableCellClasses.head}`]: {
        background: "linear-gradient(180deg, #390342 0%, #021339 100%)",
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
    '&:last-child td, &:last-child th': {
        border: 0,
    },
}));

// Customized table component
export default function TrackServicesTable({ trackServiceData }: { trackServiceData: any }) {
    return (
        <TableContainer component={Paper}>
            <Table sx={{ minWidth: 700 }} aria-label="customized table">
                <TableHead>
                    <TableRow>
                        <StyledTableCell className='!font-sarabun'>Date</StyledTableCell>
                        <StyledTableCell align="right" className='!font-sarabun'>Service Name</StyledTableCell>
                        <StyledTableCell align="right" className='!font-sarabun'>Status</StyledTableCell>
                        <StyledTableCell align="right" className='!font-sarabun'>Action</StyledTableCell>
                    </TableRow>
                </TableHead>
                <TableBody>
                    {trackServiceData.map((row: any, index: number) => (
                        <StyledTableRow key={index}>
                            <StyledTableCell component="th" scope="row" className='!font-sarabun'>
                                {row.date}
                            </StyledTableCell>
                            <StyledTableCell align="right" className='!font-sarabun'>{row.serviceName}</StyledTableCell>
                            <StyledTableCell align="right" className='!font-sarabun'>{row.status}</StyledTableCell>
                            <StyledTableCell align="right" >
                                <a href="#" className="text-blue-500 !font-sarabun" >{row.action}</a>
                            </StyledTableCell>
                        </StyledTableRow>
                    ))}
                </TableBody>
            </Table>
        </TableContainer>
    );
}
