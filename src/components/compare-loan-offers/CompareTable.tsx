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
    
    const [isLoggedIn, setIsLoggedIn] = React.useState<boolean>(false);

    React.useEffect(()=>{
        const token = localStorage.getItem("token")
        if (token) {
            setIsLoggedIn(true); 
        } else {
            setIsLoggedIn(false); 
        }
    }, []
    )

    return (
        <div className='px-36 py-12 relative'> 
            <TableContainer component={Paper}>
                <Table sx={{ minWidth: 400 }} aria-label="customized table">
                    <TableHead>
                        <TableRow>
                            <StyledTableCell>Bank Name</StyledTableCell>
                            <StyledTableCell>Loan Amount</StyledTableCell>
                            <StyledTableCell>Interest Rate</StyledTableCell>
                            <StyledTableCell>Processing Time</StyledTableCell>
                            <StyledTableCell>Processing Fee</StyledTableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {dummyData.map((row, index) => {
                            const isBlurred = !isLoggedIn && index >= 5; 
                            return (
                                <StyledTableRow key={index}>
                                    <StyledTableCell component="th" scope="row" className={isBlurred ? 'blur-sm' : ''}>
                                        {row.subject}
                                    </StyledTableCell>
                                    <StyledTableCell className={isBlurred ? 'blur-sm' : ''}>{row.loanAmount}</StyledTableCell>
                                    <StyledTableCell className={isBlurred ? 'blur-sm' : ''}>{row.interestRate}</StyledTableCell>
                                    <StyledTableCell className={isBlurred ? 'blur-sm' : ''}>{row.processingTime}</StyledTableCell>
                                    <StyledTableCell className={isBlurred ? 'blur-sm' : ''}>{row.processingFee}</StyledTableCell>

                                    {index === 5 && !isLoggedIn && (
                                        <div className="absolute top-0 left-0 w-full h-full  bg-opacity-70 flex flex-col items-center justify-center z-10">
                                            <p className="text-[#3A3A3A] text-3xl ">SignUp/SignIn to view full list</p>
                                            <div className="">
                                            <button
                                            className="shin bg-custom-effect p-2 w-[180px] rounded-10 mt-6 mr-8 text-white font-bold wow animate__animated animate__fadeInUp hover:scale-105 transition-custom"
                                                > SignUp/SignIn</button>
                                                  
         
                                            </div>
                                        </div>
                                    )}
                                </StyledTableRow>
                            );
                        })}
                    </TableBody>
                </Table>
            </TableContainer>
        </div>
    );
}

export default CompareTable;
