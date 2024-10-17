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

export default function AboutScholarship() {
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
                        <Tab label="Eligibility" {...a11yProps(1)} sx={{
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
                        }} />
                    </Tabs>
                </Box>
                <CustomTabPanel value={value} index={0}>
                    <div className='w-[900px] text-justify space-y-4'>
                    <p >The K.C. Mahindra Scholarships for Post-Graduate Studies Abroad is a prestigious program that supports Indian students pursuing higher education internationally. These scholarships, offered by the K.C. Mahindra Education Trust, aim to empower talented individuals to further their academic and professional aspirations at renowned institutions worldwide. </p>
                     <p>The scholarship program provides financial assistance to selected candidates for their post-graduate studies in various fields. While the exact amount may vary, the scholarship typically offers a significant contribution towards tuition fees and living expenses. Recipients are chosen based on their academic excellence, leadership potential, and commitment to making a positive impact in their chosen fields and in society.
                     </p>
                     <p>K.C. Mahindra Scholarships are highly competitive and widely respected in academic and professional circles. They offer recipients not only financial support but also the opportunity to join a network of distinguished alumni who have gone on to make significant contributions in various sectors globally.

</p>

                    </div>
                   
                </CustomTabPanel>
                <CustomTabPanel value={value} index={1}>
                <div className='w-[900px] text-justify space-y-4'>
                    <p >The K.C. Mahindra Scholarships for Post-Graduate Studies Abroad is a prestigious program that supports Indian students pursuing higher education internationally. These scholarships, offered by the K.C. Mahindra Education Trust, aim to empower talented individuals to further their academic and professional aspirations at renowned institutions worldwide. </p>
                     <p>The scholarship program provides financial assistance to selected candidates for their post-graduate studies in various fields. While the exact amount may vary, the scholarship typically offers a significant contribution towards tuition fees and living expenses. Recipients are chosen based on their academic excellence, leadership potential, and commitment to making a positive impact in their chosen fields and in society.
                     </p>
                     

                    </div>
                </CustomTabPanel>
                <CustomTabPanel value={value} index={2}>
                <div className='w-[900px] text-justify space-y-4'>
                    <p >The K.C. Mahindra Scholarships for Post-Graduate Studies Abroad is a prestigious program that supports Indian students pursuing higher education internationally. These scholarships, offered by the K.C. Mahindra Education Trust, aim to empower talented individuals to further their academic and professional aspirations at renowned institutions worldwide. </p>
                     

                    </div>
                </CustomTabPanel>
            </Box>
        </div>
    );
}
