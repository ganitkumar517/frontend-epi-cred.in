import * as React from 'react';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import Box from '@mui/material/Box';
import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper } from '@mui/material';

interface TabPanelProps {
    children?: React.ReactNode;
    index: number;
    value: number;
}

interface BenefitItem {
  header: string;
  value: string;
}

// Define the props type for the component
interface AboutScholarshipProps {
  scholarships: {
    scrapedDetails: {
      benefitsTable: BenefitItem[];
      [key: string]: any; // Allows for other unknown properties
    };
  };
}

function CustomTabPanel(props: TabPanelProps) {
    const { children, value, index, ...other } = props;

    return (
        <div
            role="tabpanel"
            hidden={value !== index}
            id={`simple-tabpanel-${index}`}
            aria-labelledby={`simple-tab-${index}`}
            {...other}
        >
            {value === index && <Box sx={{ p: 3 }}>{children}</Box>}
        </div>
    );
}

function a11yProps(index: number) {
    return {
        id: `simple-tab-${index}`,
        'aria-controls': `simple-tabpanel-${index}`,
    };
}

export default function AboutScholarship({ scholarships }: AboutScholarshipProps) {
    const [value, setValue] = React.useState(0);

    const handleChange = (event: React.SyntheticEvent, newValue: number) => {
        setValue(newValue);
    };

    const renderTable = (data: any[]) => (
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
                  width: '100%',
                  maxWidth: '100%'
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
                    {data.map((row, index) => (
                        <TableRow key={index}>
                            <TableCell>{row.header}</TableCell>
                            <TableCell>{row.value}</TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </TableContainer>
        </div>
    );

    const renderBulletPoints = (text: string) => (
      <div className="space-y-4 bg-white border border-gradient rounded-lg shadow-md p-4 flex flex-col text-left hover:shadow-[0px_12px_32px_0px_rgba(68,121,206,0.32)] transition-shadow duration-300">
        {text.split("\r\n").map((item, index) => {
          const [header, description] = item.split(":"); // Split the header and description based on ':'
          return (
            <div
              key={index}
              className=" text-[#02347D]  gap-4 justify-center items-center "
            >
              <div className="flex flex-col items-start w-full">
                <p className="font-bold text-base">{header}: <span className="text-base font-normal">{description}</span></p> {/* Bold Header */}
              </div>
            </div>
          );
        })}
      </div>
    );

    return (
        <div className="flex flex-col justify-center items-center pt-16">
            <Box sx={{ width: '100%', typography: 'body1', display: 'flex', flexDirection: 'column' }}>
                {/* Tabs Section */}
                <Box sx={{ borderBottom: 1, borderColor: 'divider', width: '100%', display: 'flex', justifyContent: 'center' }}>
                    <Tabs
                        value={value}
                        onChange={handleChange}
                        aria-label="basic tabs example"
                        TabIndicatorProps={{
                            sx: {
                                backgroundColor: 'black',
                                height: '3px',
                            },
                        }}
                        sx={{ textAlign: 'center' }}
                    >
                        <Tab
                            label="About the scholarship"
                            {...a11yProps(0)}
                            sx={{
                                color: 'black',
                                '&.Mui-selected': {
                                    color: 'black',
                                    fontWeight: '600',
                                },
                                flexGrow: 1,
                                textAlign: 'center',
                            }}
                        />
                        <Tab
                            label="Benefits"
                            {...a11yProps(1)}
                            sx={{
                                color: 'black',
                                '&.Mui-selected': {
                                    color: 'black',
                                    fontWeight: '600',
                                },
                                flexGrow: 1,
                                textAlign: 'center',
                            }}
                        />
                        <Tab
                            label="Eligibility and Process"
                            {...a11yProps(2)}
                            sx={{
                                color: "black",
                                "&.Mui-selected": {
                                    color: "black",
                                    fontWeight: "600",
                                },
                                flexGrow: 1,
                                textAlign: "center",
                            }}
                        />
                    </Tabs>
                </Box>

                {/* Tab Panels Section */}
                <CustomTabPanel value={value} index={0}>
                    <div className="space-y-6">
                        <h2 className='text-3xl font-bold'>About the Scholarship</h2>
                        {renderBulletPoints(scholarships.scrapedDetails.description)}
                        {renderTable(scholarships.scrapedDetails.table)}
                    </div>
                </CustomTabPanel>
                <CustomTabPanel value={value} index={1}>
                    <div className="space-y-6">
                        <h2 className="text-3xl font-bold">Benefits</h2>
                        {renderBulletPoints(scholarships.scrapedDetails.Benefits)}
                        <div className="grid sm:grid-cols-2 lg:grid-cols-4 md:grid-cols-3 gap-4 md:gap-6 justify-items-center lg:w-[900px] w-full md:mx-auto py-10">
                            {scholarships.scrapedDetails.benefitsTable.map((benefit: BenefitItem, index: number) => {
                                // Determine text color based on the value
                                let textColor = '';
                                if (benefit.value.toLowerCase() === 'full covered') {
                                    textColor = 'text-green-600'; // Full covered -> Green
                                } else if (benefit.value.toLowerCase() === 'partial covered') {
                                    textColor = 'text-orange-500'; // Partial covered -> Orange
                                } else if (benefit.value.toLowerCase() === 'not covered') {
                                    textColor = 'text-red-600'; // Not covered -> Red
                                }

                                return (
                                    <div
                                        key={index}
                                        className="w-48 h-48 text-[#02347D] gap-4 justify-center items-center bg-white border border-gradient !rounded-lg shadow-md p-4 flex flex-col text-center hover:shadow-[0px_12px_32px_0px_rgba(68,121,206,0.32)] transition-shadow duration-300"
                                    >
                                        <div className="flex items-end gap-2">
                                            <h3 className="font-semibold">{benefit.header}</h3>
                                        </div>
                                        <p className={`text-xl font-bold ${textColor}`}>{benefit.value}</p>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </CustomTabPanel>
                <CustomTabPanel value={value} index={2}>
                    <div className="space-y-6">
                        <h2 className='text-3xl font-bold'>Eligibility Criteria</h2>
                        {renderBulletPoints(scholarships.scrapedDetails.eligibilityCriteria)}
                        <div itemScope itemType="http://schema.org/FAQPage">
                            <div itemProp="mainEntity" itemScope itemType="http://schema.org/Question">
                                <div itemProp="name">
                                    <h2 className='text-3xl font-bold'>How to Apply</h2>
                                </div>
                                <div itemProp="acceptedAnswer" itemScope itemType="https://schema.org/Answer">
                                    <div itemProp="text">
                                        {renderBulletPoints(scholarships.scrapedDetails.applicationProcess.join("\r\n"))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </CustomTabPanel>
            </Box>
        </div>
    );
}