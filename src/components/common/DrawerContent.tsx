import * as React from 'react';
import Box from '@mui/material/Box';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import Collapse from '@mui/material/Collapse';
import Typography from '@mui/material/Typography';
import Image from 'next/image';
const Logo = "https://res.cloudinary.com/dydvnnl6r/image/upload/v1757497453/logo_and_tagline_z5hxyn.webp";
import ExpandLess from '@mui/icons-material/ExpandLess';
import ExpandMore from '@mui/icons-material/ExpandMore';
import CloseIcon from '@mui/icons-material/Close';
import { navContent } from '../../constants/navConstant';
import { useRouter } from 'next/navigation';
import { SwipeableDrawer } from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import KeyboardArrowRightIcon from '@mui/icons-material/KeyboardArrowRight';
interface DrawerContentProps {
    onClose: (event: React.KeyboardEvent | React.MouseEvent) => void;
}

type CategoryType = {
    name: string;
    subItems: {
        name: string;
        icon: string;
        href: string;
    }[];
};

type CategoryDrawerState = {
    open: boolean;
    category: CategoryType | null;
};

const DrawerContent: React.FC<DrawerContentProps> = ({ onClose }) => {
    const [openIndex, setOpenIndex] = React.useState<number | null>(null);
    const [categoryDrawer, setCategoryDrawer] = React.useState<CategoryDrawerState | null>(null);
    const router = useRouter();

    const handleItemClick = (index: number) => {
        setOpenIndex(openIndex === index ? null : index);
        setCategoryDrawer(null); // Close category drawer if switching menu
    };

    const handleOnClickToggle = (event: React.MouseEvent, href: string) => {
        onClose(event);
        if (typeof window !== "undefined") {
            window.location.href = href;
        }
    };

    const handleContactToggle = (event: React.MouseEvent, index: number) => {
        onClose(event);
        if (typeof window !== "undefined") {
            if (index === 0) {
                const whatsappMessage = `https://wa.me/918968839609?text=Hello%20Epicred%2C%20I%20would%20like%20to%20know%20more%20about%20your%20services.`;
                window.location.href = whatsappMessage;
            } else if (index === 1) {
                window.location.href = "tel:918968839609";
            } else if (index === 2) {
                window.location.href = "mailto:info@epicred.in";
            }
        }
    };

    const handleDashboardToggle = (name: string) => {
        if (name === 'Login as Agent') {
            router.push('https://agent.epicred.in/');
        }
    };

    const handleServiceClick = (event: React.MouseEvent, href: string) => {
        onClose(event);
        if (typeof window !== "undefined") {
            window.location.href = href;
        }
    };

    // For the category drawer, manage its own open/close state
    const handleOpenCategoryDrawer = (category: CategoryType) => {
        setCategoryDrawer({ open: true, category });
    };

    const handleCloseCategoryDrawer = () => {
        setCategoryDrawer(null);
    };

    return (
        <Box
            sx={{ width: "100%", position: "relative" }}
            role="presentation"
            onKeyDown={onClose}
        >
            <div className="py-12 px-14 flex justify-center items-center bg-[#1D3357]">
                <Image src={Logo} alt="logo" width={196} height={96} className='h-auto w-auto' />
                <CloseIcon fontSize='large' className="text-white w-7 h-7 border border-white rounded-lg  absolute top-4 right-4" onClick={onClose} />
            </div>
            <hr />
            <div className="py-9 px-2.5 flex flex-col justify-between h-full">
                <div>
                    {navContent.map((menuItem, index) => (
                        <React.Fragment key={index}>
                            <ListItem
                                disablePadding
                                onClick={() => handleItemClick(index)}
                                className={`p-2 ${openIndex === index ? "font-bold" : "border-b border-[#A9C1E8] border-solid"} `}
                            >
                                <div className="flex justify-between items-center w-full py-2 ">
                                    <div className='!font-sarabun text-base '>{menuItem.name}</div>
                                    {openIndex === index
                                        ? <ExpandLess fontSize='medium' className='text-black' />
                                        : <ExpandMore fontSize='medium' className='text-black' />}
                                </div>
                            </ListItem>
                            <Collapse in={openIndex === index} timeout="auto" unmountOnExit>
                                <List component="div" disablePadding className='max-h-[400px] overflow-y-scroll'>
                                    {/* Category Drawer Logic */}
                                    {menuItem.categories?.map((category: CategoryType, catIndex: number) => (
                                        <React.Fragment key={catIndex}>
                                            <div className="px-2 border-y border-[#4479CE] bg-[#ECF2FA]">
                                                <ListItem disablePadding>
                                                    <ListItemButton onClick={() => handleOpenCategoryDrawer(category)}>
                                                        <div className='py-2 text-sm flex justify-between w-full'>
                                                            {category.name}
                                                            <KeyboardArrowRightIcon />
                                                        </div>
                                                    </ListItemButton>
                                                </ListItem>
                                            </div>
                                        </React.Fragment>
                                    ))}

                                    {/* Category Drawer */}
                                    <SwipeableDrawer
                                        anchor="left"
                                        open={!!categoryDrawer?.open}
                                        onClose={handleCloseCategoryDrawer}
                                        onOpen={() => { }}
                                        sx={{ width: '100%', zIndex: '500000' }}
                                    >
                                        {categoryDrawer?.open && (
                                            <div className="bg-white w-full h-full shadow-lg flex flex-col relative">
                                                <div className="flex items-center gap-4 px-4 py-4 bg-[#5C006B] text-white">
                                                    <button
                                                        className="font-bold text-lg"
                                                        onClick={handleCloseCategoryDrawer}
                                                    >
                                                        <ArrowBackIcon className='text-white' />
                                                    </button>
                                                    <div className='text-sm font-bold'>
                                                        {categoryDrawer.category?.name}
                                                    </div>
                                                    {/* <button
                                                        className="text-[#1D3357] font-bold text-lg"
                                                        onClick={onClose}
                                                    >
                                                        ✕
                                                    </button> */}
                                                </div>
                                                <div className="flex-1 overflow-y-auto px-4 ">

                                                    <List>
                                                        {categoryDrawer.category?.subItems.map((subItem, subIndex) => (
                                                            <ListItem
                                                                key={subIndex}
                                                                disablePadding
                                                                className='py-2 border-b border-[#4479CE]'
                                                            >
                                                                <ListItemButton
                                                                    className='flex items-center'
                                                                    component="a"
                                                                    href={subItem.href}
                                                                >
                                                                    <ListItemIcon className={`${categoryDrawer.category?.name === "Our Lending Partners" ? "" : "min-w-10"}`}>
                                                                        <Image src={subItem.icon} alt="icon" width={20} height={20} className={`${categoryDrawer.category?.name === "Our Lending Partners" ? "w-10" : ""}`} />
                                                                    </ListItemIcon>
                                                                    <div className='!font-sarabun text-sm'>{subItem.name}</div>
                                                                </ListItemButton>
                                                            </ListItem>
                                                        ))}
                                                    </List>
                                                </div>
                                            </div>
                                        )}
                                    </SwipeableDrawer>
                                    {!menuItem.categories && menuItem.subItems && menuItem.subItems.map((subItem: any, subIndex: number) => (
                                        <ListItem
                                            key={subIndex}
                                            disablePadding
                                            className="!px-4"
                                            onClick={(event) =>
                                                menuItem.name === "Contact"
                                                    ? handleContactToggle(event, subIndex)
                                                    : menuItem.name === "Dashboard"
                                                        ? handleDashboardToggle(subItem.name)
                                                        : menuItem.name === "Our Services"
                                                            ? handleServiceClick(event, `${subItem.href}`)
                                                            : handleOnClickToggle(event, `${subItem.href}`)
                                            }
                                        >
                                            <ListItemButton
                                                component="a"
                                                href={subItem.href}
                                                className='flex items-center'>
                                                <ListItemIcon>
                                                    <Image src={subItem.icon} alt="icon" width={20} height={20} />
                                                </ListItemIcon>
                                                <div className='!font-sarabun'>{subItem.name}</div>
                                            </ListItemButton>
                                        </ListItem>
                                    ))}
                                </List>
                            </Collapse>
                        </React.Fragment>
                    ))}
                </div>
                <div className='flex justify-center w-full'>
                    <button
                        className="shin bg-custom-effect hover:scale-105 transition-custom rounded-lg text-white text-base w-64 py-4 font-bold"
                        onClick={() => { if (typeof window !== "undefined") window.location.href = '/auth'; }}
                    >
                        Apply Now
                    </button>
                </div>
            </div>
        </Box>
    );
};

export default DrawerContent;