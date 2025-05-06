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
import dummyData from './comparetable.json';
import ClaimFormDialog from '../explore-more/ClaimFormDialog';
import { useEffect } from 'react';

const StyledTableCell = styled(TableCell)(({ theme }) => ({
    [`&.${tableCellClasses.head}`]: {
        background: 'linear-gradient(180deg, #390342 0%, #021339 100%)',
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

const CompareTable: React.FC = () => {
    const [isDialogOpen, setDialogOpen] = React.useState(false);
    const [isFormFilled, setIsFormFilled] = React.useState(false);

    useEffect(() => {
        const isLoggedIn = localStorage.getItem("token"); // or "isLoggedIn", depending on your implementation
        if (isLoggedIn) {
          setIsFormFilled(true);
        }
      }, []);

    const handleButtonClick = () => {
        setDialogOpen(true);
    };

    const handleFormClose = (formSubmitted: boolean) => {
        setDialogOpen(false);
        if (formSubmitted) {
            setIsFormFilled(true);
        }
    };

    return (
        <div className='lg:px-36 px-4 py-12 relative'>
            {!isFormFilled && (
                <div className="absolute top-0 left-0 right-0 bottom-0 w-full h-full bg-white bg-opacity-70 flex flex-col items-center justify-center z-10">
                    <p className="text-[#3A3A3A] text-xl text-center md:text-3xl">
                        Fill Form to view full list
                    </p>
                    <button
                        onClick={handleButtonClick}
                        className="shin bg-custom-effect p-2 w-[180px] rounded-10 mt-6 text-white font-bold hover:scale-105 transition-custom"
                    >
                        Fill Form
                    </button>
                    <ClaimFormDialog
                        isShow={isDialogOpen}
                        onClose={handleFormClose}
                        prize="Loan Offers"
                        leadBySource={typeof window !== "undefined" ? window.location.href : "fallback-url"}
                        onClickName='Compare loan Offer tool'
                    />
                </div>
            )}

            <div className={`overflow-x-auto non-copy ${!isFormFilled ? 'blur-sm' : ''}`}>
                <TableContainer component={Paper}>
                    <Table sx={{ minWidth: 400 }} aria-label="customized table">
                        <TableHead>
                            <TableRow>
                                <StyledTableCell className='!font-bold'>Bank Name</StyledTableCell>
                                <StyledTableCell className='!font-bold'>Loan Amount</StyledTableCell>
                                <StyledTableCell className='!font-bold'>Interest Rate</StyledTableCell>
                                <StyledTableCell className='!font-bold'>Processing Time</StyledTableCell>
                                <StyledTableCell className='!font-bold'>Processing Fee</StyledTableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {dummyData.map((row, index) => (
                                <StyledTableRow key={index}>
                                    <StyledTableCell component="th" scope="row">
                                        {row.subject}
                                    </StyledTableCell>
                                    <StyledTableCell>{row.loanAmount}</StyledTableCell>
                                    <StyledTableCell>{row.interestRate}</StyledTableCell>
                                    <StyledTableCell>{row.processingTime}</StyledTableCell>
                                    <StyledTableCell>{row.processingFee}</StyledTableCell>
                                </StyledTableRow>
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>
            </div>

            <style jsx>{`
                .blur-sm {
                    filter: blur(5px);
                    pointer-events: none; /* Prevents user interaction when blurred */
                }

                @media (max-width: 600px) {
                    .MuiTableCell-root {
                        font-size: 14px; 
                    }
                }
            `}</style>
        </div>
    );
}

export default CompareTable;
