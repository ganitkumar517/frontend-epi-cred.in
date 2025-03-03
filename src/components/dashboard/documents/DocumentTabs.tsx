'use client'
import * as React from 'react';
import { useTheme } from '@mui/material/styles';
import AppBar from '@mui/material/AppBar';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import Box from '@mui/material/Box';

function a11yProps(index: number) {
    return {
        id: `full-width-tab-${index}`,
        'aria-controls': `full-width-tabpanel-${index}`,
    };
}

const DocumentsTabs = ({ categories, onChangeTab }: { categories: string[], onChangeTab: (index: number) => void }) => {
    const theme = useTheme();
    const [value, setValue] = React.useState(0);

    const handleChange = (event: React.SyntheticEvent, newValue: number) => {
        setValue(newValue);
        onChangeTab(newValue);
    };

    return (
        <Box sx={{ bgcolor: 'background.paper', width: '100%' }}>
            <AppBar position="static" className='!bg-[#02347D] '>
                <div className='w-screen md:w-auto lg:w-auto overflow-scroll scroll-hide'>
                    <Tabs
                        value={value}
                        onChange={handleChange}
                        indicatorColor="secondary"
                        textColor="inherit"
                        variant="fullWidth"
                        aria-label="full width tabs example"
                        className='w-[700px] md:w-full'
                    >
                        {categories.map((category, index) => (
                            <Tab key={index} label={category} className='!font-sarabun !font-normal'
                                aria-labelledby={`full-width-tab-${index}`}
                            // {...a11yProps(index)}
                            />
                        ))}
                    </Tabs>
                </div>
            </AppBar>
            <style>{`
            .MuiTabs-indicator{
             background-color: white;
             height: 4px;
            }
            `}</style>
        </Box>
    );
};

export default DocumentsTabs;
