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
import { useRouter } from 'next/navigation';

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
    const router = useRouter();

    React.useEffect(() => {
        const token = localStorage.getItem("token");
        setIsLoggedIn(!!token);
    }, []);

    return (
        <div className='lg:px-36 px-4 py-12 relative'>
            <div className="overflow-x-auto"> {/* Enable horizontal scrolling */}
                <TableContainer component={Paper}>
                    <Table sx={{ minWidth: 400 }} aria-label="customized table">
                        <TableHead  >
                            <TableRow>
                                <StyledTableCell className='!font-bold'>Bank Name</StyledTableCell>
                                <StyledTableCell className='!font-bold'>Loan Amount</StyledTableCell>
                                <StyledTableCell className='!font-bold'>Interest Rate</StyledTableCell>
                                <StyledTableCell className='!font-bold'>Processing Time</StyledTableCell>
                                <StyledTableCell className='!font-bold'>Processing Fee</StyledTableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {dummyData.map((row, index) => {
                                const isBlurred = !isLoggedIn && index >= 5;
                                return (
                                    <StyledTableRow key={index} >
                                        <StyledTableCell component="th" scope="row" className={isBlurred ? 'blur-sm' : ''}>
                                            {row.subject}
                                        </StyledTableCell>
                                        <StyledTableCell className={isBlurred ? 'blur-sm' : ''}>{row.loanAmount}</StyledTableCell>
                                        <StyledTableCell className={isBlurred ? 'blur-sm' : ''}>{row.interestRate}</StyledTableCell>
                                        <StyledTableCell className={isBlurred ? 'blur-sm' : ''}>{row.processingTime}</StyledTableCell>
                                        <StyledTableCell className={isBlurred ? 'blur-sm' : ''}>{row.processingFee}</StyledTableCell>
                                    </StyledTableRow>
                                );
                            })}
                            {!isLoggedIn && (
                                <div className="absolute top-0 left-0 right-0 bottom-0 w-full h-32 mx-auto my-auto bg-opacity-70 flex flex-col items-center justify-center">
                                    <p className="text-[#3A3A3A] text-xl text-center md:text-3xl" >SignUp/SignIn to view full list</p>
                                    <button
                                      onClick={() => router.push('/auth')}
                                      className="shin bg-custom-effect p-2 w-[180px] rounded-10 mt-6 text-white font-bold hover:scale-105 transition-custom"
                                    >
                                        SignUp/SignIn
                                    </button>
                                </div>
                            )}
                        </TableBody>
                    </Table>
                </TableContainer>
            </div>

            <style jsx>{`
                .blur-sm {
                    filter: blur(4px);
                }

                @media (max-width: 600px) {
                    .MuiTableCell-root {
                        font-size: 14px; // Smaller font size for mobile
                    }
                }
            `}</style>
        </div>
    );
}

export default CompareTable;
