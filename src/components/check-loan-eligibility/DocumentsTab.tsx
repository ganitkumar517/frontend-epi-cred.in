'use client';

import * as React from 'react';
import AppBar from '@mui/material/AppBar';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import Box from '@mui/material/Box';
import useMediaQuery from '@mui/material/useMediaQuery';
import { useTheme } from '@mui/material/styles';

function a11yProps(index: number) {
    return {
        id: `full-width-tab-${index}`, // ID of the tab
        'aria-controls': `full-width-tabpanel-${index}`, // Links to the tabpanel
    };
}

const DocumentsTabs = ({
    categories,
    onChangeTab,
    currentStep,
    items,
    setItems,
}: {
    categories: string[];
    onChangeTab: (index: number) => void;
    currentStep: number;
    items: number[];
    setItems: any;
}) => {
    const [value, setValue] = React.useState(currentStep);
    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down('sm')); // Mobile detection

    const handleChange = (event: React.SyntheticEvent, newValue: number) => {
        if (items.includes(newValue)) {
            setValue(newValue);
            onChangeTab(newValue);
        }
    };

    React.useEffect(() => {
        setValue(currentStep);
    }, [currentStep]);

    return (
        <Box sx={{ bgcolor: 'background.paper', width: '100%' }}>
            <AppBar position="static" className="!bg-[#02347D]">
                <div className="overflow-x-auto w-full">
                    <Tabs
                        value={value}
                        onChange={handleChange}
                        indicatorColor="secondary"
                        textColor="inherit"
                        variant={isMobile ? 'scrollable' : 'fullWidth'}
                        scrollButtons="auto"
                        aria-label="Document tabs"
                    >
                        {categories.map((category, index) => (
                            <Tab
                                key={index}
                                label={category}
                                className="!font-sarabun !font-normal"
                                id={`full-width-tabpanel-${index}`}
                                aria-labelledby={`full-width-tab-${index}`}
                            // {...a11yProps(index)}
                            />
                        ))}
                    </Tabs>
                </div>
            </AppBar>
            <style>{`
                .MuiTabs-indicator {
                    background-color: white;
                    height: 4px;
                }
            `}</style>
        </Box>
    );
};

export default DocumentsTabs;
