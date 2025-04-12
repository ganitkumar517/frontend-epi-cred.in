'use client';
import React, { useEffect, useState } from 'react';
import Logo from '../../../../public/image/Logo.svg';
import { sideBarRoute } from './sidebarRoute';
import Image from 'next/image';
import { usePathname, useRouter } from 'next/navigation';
import { getAccessToken, getAdminAccessToken, getAdminProfilePic, getProfilePic, logOutAdmin } from '@/utils';
import ProfilePic from '../../../../public/dashboard/profile-pic.svg';
import { jwtDecode } from 'jwt-decode';
import { AppBar, Toolbar, IconButton, Drawer, List, ListItem, ListItemIcon, ListItemText, Box, Popper, Fade } from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';

interface JwtPayload {
    sub: string;
    name: string;
    email: string;
}

export default function SideBarNav({ children }: { children: React.ReactNode }) {
    const [userRole, setUserRole] = useState('Admin');
    const router = useRouter();
    const pathName = usePathname();
    const [profile, setProfile] = useState<JwtPayload | null>(null);
    const [profilePic, setProfilePic] = useState<string | null>(null);
    const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
    const [open, setOpen] = useState(false);
    const [drawerOpen, setDrawerOpen] = useState(false); // State to manage the drawer

    useEffect(() => {
        const storedProfile = getAdminAccessToken();
        setProfilePic(getAdminProfilePic());
        if (storedProfile) {
            try {
                const decoded: JwtPayload = jwtDecode(storedProfile);
                setProfile(decoded);
            } catch (error) {
                router.push('/');
                console.error('Error decoding JWT:', error);
            }
        }
    }, []);

    const handleProfileMouseEnter = (event: React.MouseEvent<HTMLElement>) => {
        setAnchorEl(event.currentTarget);
        setOpen(true);
    };

    const handleProfileMouseLeave = () => {
        setAnchorEl(null);
        setOpen(false);
    };


    const id = open ? 'profile-popper' : undefined;

    const toggleDrawer = (open: boolean) => {
        setDrawerOpen(open);
    };

    return (
        <div className='flex'>
            {/* AppBar for Mobile and Tablet */}
            <div className='lg:hidden drawer'>
                <AppBar position="fixed" className='lg:hidden xl:hidden' sx={{ background: 'white' }}>
                    <Toolbar className="flex justify-between text-gray-400">
                        <Box sx={{ width: '100px' }}>
                            <a href="/" className="flex items-center space-x-3 rtl:space-x-reverse">
                                <Image src={Logo} alt='logo' />
                            </a>
                        </Box>
                        <IconButton
                            color="inherit"
                            edge="start"
                            onClick={() => toggleDrawer(true)}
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
                                <a href="/dashboard" className="flex items-center space-x-3 rtl:space-x-reverse">
                                    <Image src={Logo} alt='logo' width={64} height={64} />
                                </a>
                            </div>
                        </Box>
                        <List>
                            {sideBarRoute
                                .filter(({ roles }) => roles.includes(userRole))
                                .map((route, idx) => (
                                    <ListItem button key={idx} onClick={() => {
                                        if (route.name === "Log Out") {
                                            logOutAdmin();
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
                    </Box>
                </Drawer>
            </div>

            {/* Sidebar for Desktop */}
            <div className="hidden z-10 lg:flex fixed top-0 bottom-0 w-40 flex-col justify-between items-center py-12 px-6 text-[#FFFFFF80]" style={{ background: 'linear-gradient(180deg, #390342 0%, #021339 100%)' }}>
                <div className='flex gap-10 flex-col'>
                    <div className='w-full h-20 rounded-[16px] p-2 bg-white flex justify-center items-center'>
                        <a href="/dashboard" className="flex items-center space-x-3 rtl:space-x-reverse">
                            <Image src={Logo} alt='logo' />
                        </a>
                    </div>
                    <div className='gap-6 flex flex-col justify-center'>
                        {sideBarRoute
                            .filter(({ roles }) => roles.includes(userRole))
                            .map((route, idx) => (
                                route.name !== 'Log Out' ?
                                    <button
                                        key={idx}
                                        className={`flex items-center gap-2 hover:text-white 
                                        ${pathName === route.path || (route.path === '/dashboard' && (pathName === '/dashboard/education-loan' || pathName === '/dashboard/documents'))
                                                ? 'text-white'
                                                : ''}`
                                        } onClick={() => {
                                            if (route.name === "Log Out") {
                                                logOutAdmin();
                                            } else {
                                                router.push(route.path);
                                            }
                                            toggleDrawer(false);
                                        }}
                                    >
                                        <Image src={route.icon} alt='icons' width={20} height={20} className='text-[#FFFFFF80]' />
                                        {route.name}
                                    </button> : <></>
                            ))}
                    </div>
                </div>
                <div
                    className='flex flex-col gap-2 items-center cursor-pointer'
                    onMouseEnter={handleProfileMouseEnter}
                    onMouseLeave={handleProfileMouseLeave}
                >
                    <div className='overflow-hidden w-10 h-10 rounded-full border-4 border-[#02347D] flex justify-center items-center' style={{ boxShadow: '8px 8px 48px 8px #0000003D' }}>
                        <Image src={ProfilePic} alt='profile' width={40} height={40} />
                    </div>
                    <div>
                        <p className='font-bold text-white text-center'>{profile?.name}</p>
                        <p className='text-white text-xs text-center'>{profile?.email}</p>
                    </div>
                    <Popper
                        id={id}
                        open={open}
                        anchorEl={anchorEl}
                        transition
                        sx={{ zIndex: 50 }}
                    >
                        {({ TransitionProps }) => (
                            <Fade {...TransitionProps} timeout={350}>
                                <Box sx={{ p: 1, m: 2, bgcolor: '#FFFFFF', boxShadow: '0px 16px 32px 0px #4479CE29', borderRadius: '16px', display: 'flex', flexDirection: 'column', width: '200px' }}>
                                    {/* <button
                                        className='!py-2 hover:bg-gray-200 text-[#3A3A3A] rounded-lg font-bold'
                                        onClick={() => router.push('/dashboard/profile')}
                                    >
                                        Profile
                                    </button> */}
                                    <button
                                        className='!py-2 hover:bg-gray-200 text-[#3A3A3A] rounded-lg font-bold'
                                        onClick={logOutAdmin}
                                    >
                                        Logout
                                    </button>
                                </Box>
                            </Fade>
                        )}
                    </Popper>
                </div>
            </div>

            {/* Main Content */}
            <div className='flex-grow lg:ml-40 lg:mt-6 mt-10'>
                {children}
                <div className='fixed bottom-4 right-10'>
                    <span className='text-secondary-75'>Powered by <span className='text-[#4479CE]'>Epischolar Edtech</span></span>
                </div>
            </div>
            <style>{`
            .MuiPaper-root.MuiDrawer-paper{
              width: auto !important;
            }`}</style>
        </div>
    );
}
