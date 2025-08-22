'use client';
import React, { useRef, useEffect, useState } from 'react';
import { Tabs, Tab, Box, Paper } from '@mui/material';
import CostSide from '../roi-calculator/CostSide'
import ReturnSide from '../roi-calculator/ReturnSide'
import Factors from '../roi-calculator/Factors'
import HowToApply from '../roi-calculator/HowToApply'
import WhatRoi from '../roi-calculator/WhatRoi'

interface TabItem {
    label: string;
    content: React.ReactNode;
}

interface TabsCardProps {
    heading?: string;
    tabs: TabItem[];
    height?: string | number;
    backgroundColor?: string;
}

const TabsCard: React.FC<TabsCardProps> = ({ heading, tabs, height, backgroundColor }) => {
    const [value, setValue] = useState(0);
    const refs = useRef<(HTMLDivElement | null)[]>([]);
    const containerRef = useRef<HTMLDivElement>(null);

    const handleChange = (event: React.SyntheticEvent, newValue: number) => {
        setValue(newValue);
        refs.current[newValue]?.scrollIntoView({ behavior: 'smooth', block: "start" });
    };

    // Automatically update active tab based on scroll position
    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        const target = entry.target as HTMLDivElement;
                        const index = refs.current.indexOf(target);
                        if (index !== -1) {
                            setValue(index);
                        }
                    }
                });
            },
            {
                root: containerRef.current, // Observe within the scrollable container
                threshold: 0.3, // Trigger when 30% of the section is visible
            }
        );

        refs.current.forEach((ref) => {
            if (ref) {
                observer.observe(ref);
            }
        });

        return () => {
            refs.current.forEach((ref) => {
                if (ref) {
                    observer.unobserve(ref);
                }
            });
        };
    }, []);



    return (
        <div className='border-gradient  !rounded-xl overflow-hidden'>

            <Box
                ref={containerRef}
                sx={{
                    height: height || '800px',
                    overflowY: 'auto',
                    display: 'flex',
                    flexDirection: 'column',
                    position: 'relative',
                    bgcolor: backgroundColor || '#ffffff',
                }}
            >
                <Paper
                    elevation={3}
                    sx={{
                        position: 'sticky',
                        overflowY: 'scroll',
                        top: 0,
                        zIndex: 10,
                        bgcolor: backgroundColor || '#ffffff',
                        width: '100%',
                    }}
                >
                    <Tabs
                        value={value}
                        onChange={handleChange}
                        variant="scrollable"
                        scrollButtons="auto"
                        allowScrollButtonsMobile
                        sx={{
                            overflowX: 'auto',
                            '.MuiTabs-scroller': {
                                overflowY: 'hidden',
                            },
                            '.MuiTab-root': {
                                color: '#000000',
                                whiteSpace: 'nowrap',
                                fontWeight: 'bold',
                                mx: { xs: 1, md: 0 }, // Increase these values for more gap
                                px: { xs: 1, md: 4 },
                                py: { xs: 0.5, md: 1 },
                                fontSize: '14px',
                                textTransform: 'none',
                                minHeight: '48px',
                                minWidth: '0px',
                                flex: { xs: '0 0 auto', md: 1 }, // make tabs equal width on md+
                                textAlign: 'center',
                            },
                            '.Mui-selected': {
                                color: '#000000 !important',
                            },
                            '.css-heg063-MuiTabs-flexContainer': {
                                justifyContent: 'space-around',
                            },
                            '.MuiTabs-flexContainer': {
                                overflowX: 'auto',
                                // display: 'block',
                                minWidth: 'min-content'
                                // width: '2150px',
                            },
                            'MuiPaper-root': {
                                display: 'none',
                                zIndex: '50 !important',
                            },
                        }}
                    >
                        {tabs.map((tab, index) => (
                            <Tab key={index} label={tab.label} />
                        ))}
                    </Tabs>


                </Paper>

                {/* Scrollable Content */}
                <Box
                    sx={{
                        flex: 1,
                        overflowY: 'auto',
                        bgcolor: backgroundColor || '#ffffff',

                    }}
                    className="px-4 md:px-0"
                >
                    {tabs.map((tab, index) => (
                        <Box
                            key={index}
                            ref={(el: HTMLDivElement | null) => { refs.current[index] = el; }}
                            sx={{ p: 3 }}
                        >
                            {tab.content}
                        </Box>
                    ))}
                </Box>
            </Box>

        </div >
    );
};

export default TabsCard;