'use client'
import React, { useState } from 'react'
import { sideBarRoute } from './sidebarRoute';
import Image from 'next/image';
import Logo from '../../../../public/dashboard/mobile-logo.svg'
import GlobeIcon from '../../../../public/dashboard/golder-world-icon.svg'
import { usePathname, useRouter } from 'next/navigation';
import { AppBar, Toolbar, IconButton, Drawer, List, ListItem, ListItemIcon, ListItemText, Box } from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu'; // MUI menu icon
import { logOut } from '@/utils';
import HomeIcon from '../../../../public/image/Home.svg'

export default function SideBarNav({ children }: { children: React.ReactNode }) {
    const [userRole, setUserRole] = useState('User');
    const [drawerOpen, setDrawerOpen] = useState(false); // State to manage drawer
    const router = useRouter();
    const pathName = usePathname();

    const toggleDrawer = (open: boolean) => {
        setDrawerOpen(open);
    };

    return (
        <div className='flex'>
            {/* AppBar for Mobile and Tablet */}
            <div className='lg:hidden drawer'>
                <AppBar position="fixed" className='lg:hidden xl:hidden' sx={{ background: 'white' }}>
                    <Toolbar className="flex justify-between text-gray-400 ">
                        <Box sx={{ width: '100px' }}>
                            <Image src={Logo} alt='logo' />
                        </Box>
                        <IconButton
                            color="inherit"
                            edge="start"
                            onClick={() => toggleDrawer(true)}
                            aria-label='menu button'
                        >
                            <MenuIcon />
                        </IconButton>
                    </Toolbar>
                </AppBar>

                {/* Drawer for Mobile and Tablet */}
                <Drawer
                    anchor='left'
                    open={drawerOpen}
                    onClose={() => toggleDrawer(false)}
                    className='!w-auto'
                >
                    <Box
                        sx={{ width: 250, background: 'linear-gradient(to bottom, #390342, #021339)', height: '100%', color: '#fff' }}
                        role="presentation"
                        onClick={() => toggleDrawer(false)}
                        onKeyDown={() => toggleDrawer(false)}
                    >
                        <Box sx={{ display: 'flex', justifyContent: 'center', py: 4 }}>
                            <div className='w-32 h-32 rounded-[32px] bg-white flex justify-center items-center'>
                                <Image src={Logo} alt='logo' width={64} height={64} />
                            </div>
                        </Box>
                        <List>
                            {sideBarRoute
                                .filter(({ roles }) => roles.includes(userRole))
                                .map((route, idx) => (
                                    <ListItem key={idx} onClick={() => {
                                        if (route.name === "Log Out") {
                                            logOut()
                                        } else {
                                            router.push(route.path);
                                        }
                                        toggleDrawer(false);
                                    }}>
                                        <ListItemIcon>
                                            <Image src={route.icon} alt='icons' width={20} height={20} />
                                        </ListItemIcon>
                                        <ListItemText primary={route.name} />
                                    </ListItem>
                                ))}
                        </List>
                        <Box sx={{ display: 'flex', alignItems: 'center', p: 2, cursor: 'pointer', mt: 'auto', position: 'absolute', bottom: '20px' }}>
                            <Image src={GlobeIcon} alt='icons' width={20} height={20} />
                            <span className='ml-2 font-bold community-gradient'>Explore Community</span>
                        </Box>
                    </Box>
                </Drawer>
            </div>
            {/* Sidebar for Desktop */}
            <div className="hidden lg:flex fixed top-6 bottom-6 w-56 flex-col justify-between items-center px-10 py-12 rounded-3xl text-[#FFFFFF80]"
                style={{ background: "linear-gradient(180deg, #390342 0%, #021339 100%)", marginLeft: "32px" }}>
                <div className='flex gap-10 flex-col'>
                    <div className='flex gap-2 -mx-6 pl-2 cursor-pointer' onClick={() => router.push('/')}><Image src={HomeIcon} alt='home-icon' />Back to Homepage</div>
                    <div className='w-32 h-32 rounded-[32px] bg-white flex justify-center items-center'>
                        <Image src={Logo} alt='logo' />
                    </div>
                    <div className='gap-6 flex flex-col justify-center'>
                        {sideBarRoute
                            .filter(({ roles }) => roles.includes(userRole))
                            .map((route, idx) => (
                                route.name !== 'Log Out' && (
                                    <button
                                        key={idx}
                                        className={`flex items-center gap-2 hover:text-white ${pathName === route.path ? 'text-white' : ''}`}
                                        onClick={() => router.push(route.path)}
                                    >
                                        <Image src={route.icon} alt='icons' width={20} height={20} className='text-[#FFFFFF80]' />
                                        {route.name}
                                    </button>
                                )
                            ))}
                    </div>
                </div>
                <div className='flex justify-start item-center gap-2 text-sm font-bold community-gradient whitespace-nowrap w-52 absolute bottom-10 pl-6 cursor-pointer'>
                    <Image src={GlobeIcon} alt='icons' width={20} height={20} />
                    Explore Community
                </div>
            </div>

            {/* Main Content */}
            <div className='flex-grow lg:ml-80 mt-6 relative'>
                {children}
                <div className='fixed bottom-4 right-10'>
                    <span className='text-secondary-100'>Powered by <span className='text-[#4273c3]'>Epischolar Edtech</span></span>
                </div>
            </div>
            <style>{`
            .MuiPaper-root.MuiDrawer-paper{
              width: auto !important;
            }`}</style>
        </div>
    );
}
