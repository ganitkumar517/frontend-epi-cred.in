import * as React from 'react';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import Box from '@mui/material/Box';

interface TabPanelProps {
    children?: React.ReactNode;
    index: number;
    value: number;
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

export default function AboutScholarship({ scholarships }: { scholarships: any }) {
    const [value, setValue] = React.useState(0);

    const handleChange = (event: React.SyntheticEvent, newValue: number) => {
        setValue(newValue);
    };

    return (
        <div className='flex flex-col justify-center items-center pt-16'>

            <Box sx={{ width: '100%', typography: 'body1', display: 'flex', flexDirection: 'column' }}>
                <Box sx={{ borderBottom: 1, borderColor: 'divider', width: '100%', display: 'flex' }}>
                    <Tabs value={value} onChange={handleChange} aria-label="basic tabs example" TabIndicatorProps={{
                        sx: {
                            backgroundColor: 'black',
                            height: '3px',
                        },
                    }}
                        sx={{ width: '100%' }}>
                        <Tab label="About the scholarship" {...a11yProps(0)} sx={{
                            marginRight: 20,
                            color: 'black',
                            '&.Mui-selected': {
                                color: 'black',
                                fontWeight: '600',
                            },
                        }} />
                        {/* <Tab label="Eligibility" {...a11yProps(1)} sx={{
                            marginRight: 15,
                            color: 'black',
                            '&.Mui-selected': {
                                color: 'black',
                                fontWeight: '600',
                            },
                        }} />
                        <Tab label="Process" {...a11yProps(2)} sx={{
                            marginLeft: 20,
                            color: 'black',
                            '&.Mui-selected': {
                                color: 'black',
                                fontWeight: '600',
                            },
                        }} /> */}
                    </Tabs>
                </Box>
                <CustomTabPanel value={value} index={0}>
                    <div className='w-[900px] text-justify space-y-4'>
                        {scholarships?.scrapedDetails?.description}

                    </div>

                </CustomTabPanel>
                <CustomTabPanel value={value} index={1}>
                    <div className='w-[900px] text-justify space-y-4'>
                        {scholarships?.scrapedDetails?.benefits}
                    </div>
                </CustomTabPanel>
                <CustomTabPanel value={value} index={2}>
                    <div className='w-[900px] text-justify space-y-4'>
                        {scholarships?.scrapedDetails?.applicationProcess?.map((ele: string) => (
                            <li>{ele}</li>
                        ))}
                    </div>
                </CustomTabPanel>
            </Box>
        </div>
    );
}
