import React from 'react';
import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper } from '@mui/material';

const data = [
  { category: 'Tuition and Fees', status: 'Covered' },
  { category: 'Living Expenses', status: 'Not Covered' },
  { category: 'Accommodation', status: 'Covered' },
  { category: 'Travel Expenses', status: 'Not Covered' },
  { category: 'Health Cover', status: 'Not Covered' },
  { category: 'Spouse/Child Care', status: 'Not Covered' },
  { category: 'Application', status: 'Covered' },
  { category: 'Other', status: 'Not Covered' },
];

const ScholarshipTable = () => {
  return (
    <div className='flex justify-center items-center pt-40'>

    <TableContainer component={Paper}>
      <Table sx={{ width: '659px' }}>
        <TableHead>
          <TableRow
            sx={{
              background: 'linear-gradient(180deg, #390342 0%, #021339 100%)',
            }}
          >
            <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>Expense Name</TableCell>
            <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>Is covered in the scholarship or not?</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {data.map((row, index) => (
            <TableRow
              key={row.category}
              sx={{
                background: index % 2 === 0 ? 'white' : '#DA00FF06',
              }}
            >
              <TableCell>{row.category}</TableCell>
              <TableCell>{row.status}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
    </div>
  );
};

export default ScholarshipTable;
