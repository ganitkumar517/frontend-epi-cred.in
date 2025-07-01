'use client';
import React, { useRef, useEffect, useState } from 'react';
import { Tabs, Tab, Box, Paper } from '@mui/material';

interface TabItem {
    label: string;
    content: React.ReactNode;
}

interface ContainerTabsProps {
    tabs: TabItem[];
    defaultIndex?: number;
    height?: number;
}

const ContainerTabs: React.FC<ContainerTabsProps> = ({ tabs, defaultIndex = 0, height = 400 }) => {
    const [value, setValue] = useState(defaultIndex);
    const [readMore, setReadMore] = useState(false);
    const sectionRefs = useRef<(HTMLDivElement | null)[]>([]);

    const handleChange = (event: React.SyntheticEvent, newValue: number) => {
        setReadMore(true)
        setValue(newValue);

        const section = sectionRefs.current[newValue];
        if (section) {
            const offsetTop = section.getBoundingClientRect().top + window.scrollY - 80; // 40px offset
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth',
            });
        }
    };

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        const index = sectionRefs.current.findIndex(ref => ref === entry.target);
                        if (index !== -1) {
                            setValue(index);
                        }
                    }
                });
            },
            {
                threshold: 0.3,
            }
        );

        sectionRefs.current.forEach((ref) => {
            if (ref) observer.observe(ref);
        });

        return () => {
            sectionRefs.current.forEach((ref) => {
                if (ref) observer.unobserve(ref);
            });
        };
    }, []);

    return (
        <div className='!rounded-xl px-0 md:px-4 lg:px-20 my-16 overflow-hidden'>
            <Box
                sx={{
                    height: readMore ? 'auto' : `${height}px`,
                    overflowY: 'auto',
                    display: 'flex',
                    flexDirection: 'column',
                    position: 'relative',
                    bgcolor: 'white',
                }}
            >
                <Paper
                    elevation={3}
                    sx={{
                        position: 'sticky',
                        top: 0,
                        zIndex: 1000,
                        bgcolor: '#ffffff',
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
                            position: 'sticky',
                            top: '80px',
                            '.MuiTabs-scroller': {
                                overflowY: 'hidden',
                            },
                            '.MuiTab-root': {
                                color: '#000',
                                whiteSpace: 'nowrap',
                                width: 'auto',
                                fontWeight: 'normal',
                                mx: { xs: 1, md: 0 },
                                px: { xs: 1, md: 4 },
                                py: { xs: 0.5, md: 1 },
                                fontSize: { xs: '0.75rem', md: '0.75rem' },
                                textTransform: 'none',
                                minHeight: '48px',
                                minWidth: '0px',
                                backgroundColor: 'white',
                                flex: { xs: '0 0 auto', md: 1 },
                                textAlign: 'center',
                            },
                            '.Mui-selected': {
                                color: '#4479CE !important',
                                fontWeight: 'bold',
                            },
                            '.MuiTabs-flexContainer': {
                                overflowX: 'auto',
                                display: 'block',
                                minWidth: 'min-content'
                                // width: '2150px',
                            },
                            'MuiPaper-root': {
                                display: 'none',
                            },

                        }}
                    >
                        {tabs.map((tab, idx) => (
                            <Tab key={idx} label={tab.label} />
                        ))}
                    </Tabs>
                </Paper>

                <Box sx={{ flex: 1, overflowY: 'hidden', bgcolor: 'white' }} className="px-4 md:px-0">
                    {tabs.map((tab, idx) => (
                        <Box
                            key={idx}
                            ref={(el: any) => (sectionRefs.current[idx] = el)}
                            sx={{ minHeight: '100%' }}
                        >
                            {tab.content}
                        </Box>
                    ))}
                </Box>
                {!readMore &&
                    <div
                        className='absolute bottom-0 left-0 right-0 h-16 cursor-pointer hover:underline text-sm font-bold text-center pt-6 pb-3'
                        style={{
                            background:
                                'linear-gradient(180deg, rgba(255, 255, 255, 0.00) 0%, rgba(68, 121, 206, 0.50) 100%)',
                        }}
                        onClick={() => setReadMore(!readMore)}
                    >
                        Read More
                    </div>
                }
            </Box>
        </div>
    );
};

export default ContainerTabs;
