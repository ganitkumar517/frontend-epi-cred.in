import React from 'react';
import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper } from '@mui/material';

const ScholarshipTable = ({ scholarships }: { scholarships: any }) => {
  return (
    <div className='flex justify-center items-center w-full pt-20 px-4'>

      <TableContainer component={Paper} sx={{
        width: {
          xs: '100%', // 100% width on extra-small (mobile) screens
          sm: '100%', // 100% width on small (tablet) screens
          md: '800px', // Fixed width on medium (desktop) screens and larger
        },
        maxWidth: '100%',
      }}>
        <Table sx={{
          width: {
            xs: '100%', // 100% width on extra-small (mobile) screens
            sm: '100%', // 100% width on small (tablet) screens
            md: '800px', // Fixed width on medium (desktop) screens and larger
          },
          maxWidth: '100%',
        }}>
          <TableHead>
            <TableRow
              sx={{
                background: 'linear-gradient(180deg, #390342 0%, #021339 100%)',
              }}
            >
              <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>Offered by</TableCell>
              <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>Is covered in the scholarship or not?</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {scholarships.scrapedDetails.table.map((row: any, index: number) => (
              <TableRow
                key={row.category}
                sx={{
                  background: index % 2 === 0 ? 'white' : '#DA00FF06',
                }}
              >
                <TableCell>{row.header}</TableCell>
                <TableCell>{row.value}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </div>
  );
};

export default ScholarshipTable;
