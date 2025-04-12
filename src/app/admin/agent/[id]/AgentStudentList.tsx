'use client'
import React, { useEffect, useState } from 'react';
import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, Dialog, DialogTitle, DialogContent, DialogActions, TextField, Button } from '@mui/material';
import { useParams } from 'next/navigation';
import { useEditRemarksMutation, useGenerateTokenMutation } from '@/store/api/agentApi';
import toast from 'react-hot-toast';

export default function Agent() {
    const [allStudentList, setAllStudentList] = useState([]);
    const [generateToken] = useGenerateTokenMutation();
    const [editRemarks] = useEditRemarksMutation();
    const [isLoading, setIsLoading] = useState(true);
    const [openDialog, setOpenDialog] = useState(false);
    const [selectedStudentId, setSelectedStudentId] = useState('');
    const [remarks, setRemarks] = useState('');
    const { id } = useParams();
    const fetchStudents = async () => {
        if (id) {
            setIsLoading(true);
            try {
                const payload = {
                    id: id,
                    role: 'Agent',
                };
                const token = await generateToken({ payload });
                console.log(token.data.token, 'this is token');
                const response = await fetch(`https://api.agent.epicred.in/api/v1/agent/get-all-students`, {
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${token?.data?.token}`
                    }
                });
                const data = await response.json();
                setAllStudentList(data?.data);
            } catch (error) {
                console.error('Error fetching student list:', error);
            } finally {
                setIsLoading(false);
            }
        }
    };

    useEffect(() => {
        fetchStudents();
    }, [id]);

    const handleOpenDialog = (studentId: string, remarks: any) => {
        setSelectedStudentId(studentId);
        setRemarks(remarks);
        setOpenDialog(true);
    };

    const handleCloseDialog = () => {
        setOpenDialog(false);
        setRemarks('');
    };

    const handleSubmitRemarks = async () => {
        setIsLoading(true); // Set loading state
        try {
            const response = await editRemarks({ id: selectedStudentId, remarks: remarks }).unwrap();
            toast.success('Successfully edited remarks');
            handleCloseDialog();
            // Call fetchStudents after successful edit
            fetchStudents();
        } catch (error) {
            toast.error('Edit failed');
            console.error('Error submitting remarks:', error);
        } finally {
            setIsLoading(false); // Reset loading state
        }
    };

    if (isLoading) {
        return <div>Loading...</div>;
    }

    return (
        <>
            <TableContainer component={Paper} className='mx-4'>
                <Table>
                    <TableHead>
                        <TableRow>
                            <TableCell>SR No.</TableCell>
                            <TableCell>Name</TableCell>
                            <TableCell>Email</TableCell>
                            <TableCell>Gender</TableCell>
                            <TableCell>Phone Number</TableCell>
                            <TableCell>Remarks</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {allStudentList?.map((studentData: any, index: any) => {
                            const student = studentData.student;
                            return (
                                <TableRow key={student?._id}>
                                    <TableCell>{index + 1}</TableCell>
                                    <TableCell>{student?.name}</TableCell>
                                    <TableCell>{student?.email}</TableCell>
                                    <TableCell>{student?.gender}</TableCell>
                                    <TableCell>{student?.phoneNumber}</TableCell>
                                    <TableCell>
                                        <TextField
                                            type="text"
                                            fullWidth
                                            multiline
                                            rows={1}
                                            value={student?.remarks} // Display student remarks
                                            onClick={() => handleOpenDialog(student?._id, student?.remarks)}
                                            variant="outlined"
                                            className='w-56'
                                            style={{ marginTop: '5px' }}
                                            InputProps={{
                                                readOnly: true, // Make the TextField non-editable
                                            }}
                                        />
                                    </TableCell>
                                </TableRow>
                            );
                        })}
                    </TableBody>
                </Table>
            </TableContainer>

            <Dialog open={openDialog} onClose={handleCloseDialog} fullWidth>
                <DialogTitle>Add/Edit Remarks</DialogTitle>
                <DialogContent>
                    <TextField
                        autoFocus
                        margin="dense"
                        label="Remarks"
                        type="text"
                        fullWidth
                        multiline
                        rows={12}
                        value={remarks}
                        onChange={(e) => setRemarks(e.target.value)}
                    />
                </DialogContent>
                <DialogActions>
                    <Button onClick={handleCloseDialog}>Close</Button>
                    <Button onClick={handleSubmitRemarks} variant="contained" color="primary">
                        Submit
                    </Button>
                </DialogActions>
            </Dialog>
        </>
    );
}
