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
import Button from '@mui/material/Button';
import VisibilityIcon from '@mui/icons-material/Visibility';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import { useGetBlogsByUserQuery, useDeleteBlogByUserMutation } from '@/store/api/blogApi';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogTitle from '@mui/material/DialogTitle';
import toast from "react-hot-toast";

const StyledTableCell = styled(TableCell)(({ theme }) => ({
    [`&.${tableCellClasses.head}`]: {
        background: 'linear-gradient(180deg, #390342 0%, #021339 100%)',
        color: theme.palette.common.white,
        fontWeight: 'bold',
        textAlign: 'center',
    },
    [`&.${tableCellClasses.body}`]: {
        fontSize: 16,
        textAlign: 'center',
        padding: '12px',
    },
}));

const StyledTableRow = styled(TableRow)(({ theme }) => ({
    '&:nth-of-type(odd)': {
        backgroundColor: '#F5F9FF',
    },
    '&:nth-of-type(even)': {
        backgroundColor: '#FDF5FE',
    },
    '&:last-child td, &:last-child th': {
        border: 0,
    },
}));

interface BlogData {
    title: string;
    _id: string;
    slug_url: string;
    isVerified: boolean;
}

const BlogTable: React.FC = () => {
    const router = useRouter();
    const { data: blogs, isLoading, refetch } = useGetBlogsByUserQuery({});
    const [deleteBlog] = useDeleteBlogByUserMutation();
    const [open, setOpen] = useState(false);
    const [selectedBlogId, setSelectedBlogId] = useState<string | null>(null);

    const handleClickOpen = (blogId: string) => {
        setSelectedBlogId(blogId);
        setOpen(true);
    };

    const handleClose = () => {
        setOpen(false);
        setSelectedBlogId(null);
    };

    const handleDelete = async () => {
        if (!selectedBlogId) return;
        try {
            await deleteBlog(selectedBlogId);
            refetch();
            toast.success("Blog deleted successfully!", {
                style: {
                    marginTop: "80px",
                },
            });
            setOpen(false);
        } catch (error) {
            console.error('Error deleting blog:', error);
            toast.error("Failed to delete blog. Please try again later.", {
                style: {
                    marginTop: "80px",
                },
            });
        }
    };
    const handleEdit = (blogId: string) => {
        if (typeof window !== 'undefined') {
            window.location.href = `/dashboard/blog/edit/${blogId}`;
        }
    };

    if (isLoading) {
        return <div>Loading...</div>;
    }

    return (
        <>
            <Dialog
                open={open}
                onClose={handleClose}
            >
                <DialogTitle>{"Confirm Deletion"}</DialogTitle>
                <DialogContent>
                    <DialogContentText>
                        Are you sure you want to delete this blog?
                    </DialogContentText>
                </DialogContent>
                <DialogActions>
                    <Button onClick={handleClose} color="primary">
                        No
                    </Button>
                    <Button onClick={handleDelete} color="primary" autoFocus>
                        Yes
                    </Button>
                </DialogActions>
            </Dialog>
            <TableContainer component={Paper} sx={{ width: 850 }}>
                <Table aria-label="customized table">
                    <TableHead>
                        <TableRow>
                            <StyledTableCell className='!font-sarabun'>Sr No.</StyledTableCell>
                            <StyledTableCell className='!font-sarabun'>Blog Title</StyledTableCell>
                            <StyledTableCell className='!font-sarabun'>View</StyledTableCell>
                            <StyledTableCell className='!font-sarabun'>Edit</StyledTableCell>
                            <StyledTableCell className='!font-sarabun'>Delete</StyledTableCell>
                            <StyledTableCell className='!font-sarabun'>Status</StyledTableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {blogs?.data?.map((blog: BlogData, index: number) => (
                            <StyledTableRow key={blog._id}>
                                <StyledTableCell className='!font-sarabun'>{index + 1}</StyledTableCell>
                                <StyledTableCell className='!font-sarabun'>{blog.slug_url}</StyledTableCell>
                                <StyledTableCell>
                                    <Button variant="contained" color="primary" size="small" onClick={() => router.push(`/dashboard/blog/${blog.slug_url}`)}>
                                        <VisibilityIcon />
                                    </Button>
                                </StyledTableCell>
                                <StyledTableCell>
                                    <Button
                                        variant="contained"
                                        color="secondary"
                                        size="small"
                                        onClick={() => handleEdit(blog.slug_url)}
                                    >
                                        <EditIcon />
                                    </Button>
                                </StyledTableCell>
                                <StyledTableCell>
                                    <Button
                                        variant="contained"
                                        color="error"
                                        size="small"
                                        onClick={() => handleClickOpen(blog._id)}
                                    >
                                        <DeleteIcon />
                                    </Button>
                                </StyledTableCell>
                                <StyledTableCell>
                                    {blog?.isVerified ? <p className='text-green-400'>Published</p> : <p className='text-red-400'>In-review</p>}
                                </StyledTableCell>
                            </StyledTableRow>
                        ))}
                        {blogs?.data?.length === 0 && (
                            <StyledTableRow>
                                <StyledTableCell colSpan={6} className='text-center'>No Blogs Found</StyledTableCell>
                            </StyledTableRow>
                        )}
                    </TableBody>
                </Table>
            </TableContainer>
        </>
    );
};

export default BlogTable;
