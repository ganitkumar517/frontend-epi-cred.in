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
    _id: string;
    blogTitle: string;
   
}

const BlogTable: React.FC = () => {
    const { data: blogs, isLoading, refetch } = useGetBlogsByUserQuery({});
    const [deleteBlog] = useDeleteBlogByUserMutation({});

    const handleDelete = async (blogId: string) => {
        try {
            await deleteBlog(blogId);
            refetch(); 
        } catch (error) {
            console.error('Error deleting blog:', error);
        }
    };

    if (isLoading) {
        return <div>Loading...</div>;
    }

    return (
        <TableContainer component={Paper} sx={{ width: 850 }}>
            <Table aria-label="customized table">
                <TableHead>
                    <TableRow>
                        <StyledTableCell className='!font-sarabun'>Blog Title</StyledTableCell>
                        <StyledTableCell className='!font-sarabun'>View</StyledTableCell>
                        <StyledTableCell className='!font-sarabun'>Edit</StyledTableCell>
                        <StyledTableCell className='!font-sarabun'>Delete</StyledTableCell>
                    </TableRow>
                </TableHead>
                <TableBody>
                    {blogs?.data?.map((blog: BlogData) => (
                        <StyledTableRow key={blog._id}>
                            <StyledTableCell className='!font-sarabun'>{blog.blogTitle}</StyledTableCell>
                            <StyledTableCell>
                                <Button variant="contained" color="primary" size="small">
                                    <VisibilityIcon />
                                </Button>
                            </StyledTableCell>
                            <StyledTableCell>
                                <Button variant="contained" color="secondary" size="small">
                                    <EditIcon />
                                </Button>
                            </StyledTableCell>
                            <StyledTableCell>
                                <Button 
                                    variant="contained" 
                                    color="error" 
                                    size="small"
                                    onClick={() => handleDelete(blog._id)}
                                >
                                    <DeleteIcon />
                                </Button>
                            </StyledTableCell>
                        </StyledTableRow>
                    ))}
                </TableBody>
            </Table>
        </TableContainer>
    );
};

export default BlogTable;
