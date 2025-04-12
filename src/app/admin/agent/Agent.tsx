'use client'
import { useGetAllAgentListQuery } from '@/store/api/agentApi';
import React from 'react';
import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, Button } from '@mui/material';
import { useRouter } from 'next/navigation';

export default function Agent() {
    const { data: allAgentsList, isLoading } = useGetAllAgentListQuery({});
    const router = useRouter();

    if (isLoading) {
        return <div>Loading...</div>;
    }

    const handleViewStudents = (agentId: any) => {
        router.push(`/admin/agent/${agentId}`);
    };

    return (
        <TableContainer component={Paper} className='mx-4'>
            <Table>
                <TableHead>
                    <TableRow>
                        <TableCell>SR No.</TableCell>
                        <TableCell>Name</TableCell>
                        <TableCell>Phone Number</TableCell>
                        <TableCell>Email</TableCell>
                        <TableCell>Number of Students</TableCell>
                        <TableCell>Last Activity</TableCell>
                        <TableCell>Actions</TableCell>
                    </TableRow>
                </TableHead>
                <TableBody>
                    {allAgentsList?.agents?.map((agent: any, index: any) => (
                        <TableRow key={agent?._id}>
                            <TableCell>{index + 1}</TableCell>
                            <TableCell>{agent?.name}</TableCell>
                            <TableCell>{agent?.phoneNumber}</TableCell>
                            <TableCell>{agent?.email}</TableCell>
                            <TableCell>{agent?.students?.length}</TableCell>
                            <TableCell>{new Date(agent?.updatedAt).toLocaleDateString()}</TableCell>
                            <TableCell>
                                <Button variant="contained" onClick={() => handleViewStudents(agent?._id)}>
                                    View Students
                                </Button>
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </TableContainer>
    );
}
