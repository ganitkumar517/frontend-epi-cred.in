import * as React from 'react';
import Box from '@mui/material/Box';
import List from '@mui/material/List';
import Divider from '@mui/material/Divider';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import Collapse from '@mui/material/Collapse';
import Typography from '@mui/material/Typography';
import Image from 'next/image';
const Logo = "https://res.cloudinary.com/dydvnnl6r/image/upload/w_265,h_111,c_scale,q_auto:best,f_auto/HomePage/kgovgyoxxkjw23zngowt.svg";
import ExpandLess from '@mui/icons-material/ExpandLess';
import ExpandMore from '@mui/icons-material/ExpandMore';
import CloseIcon from '@mui/icons-material/Close';
import { navContent } from '../../constants/navConstant'; // Assuming this is where your navContent is imported from
// import { useRouter } from 'next/navigation';
import Link from 'next/link';

interface DrawerContentProps {
    onClose: any;
}

const DrawerContent: React.FC<DrawerContentProps> = ({ onClose }) => {
    const [openIndex, setOpenIndex] = React.useState<number | null>(null);
    // const router = useRouter();

    const handleItemClick = (index: number) => {
        if (openIndex === index) {
            setOpenIndex(null);
        } else {
            setOpenIndex(index);
        }
    };

    const handleOnClickToggle = (name: string) => {
        onClose(false);
        const route = name.split(" ").join("-").toLowerCase();
        // if (typeof window !== "undefined") {
        //     window.location.href = `/${route}`
        // }
        return `/${route}`
    }

    const handleContactToggle = (index: number) => {
        onClose(false);
        // if (typeof window !== "undefined") {
        if (index === 0) {
            const whatsappMessage = `https://wa.me/918968839609?text=Hello%20Epicred%2C%20I%20would%20like%20to%20know%20more%20about%20your%20services.`;
            // window.location.href = whatsappMessage;
            return whatsappMessage;
        } else if (index === 1) {
            // window.location.href = "tel:918968839609"
            return "tel:918968839609"
        } else if (index === 2) {
            // window.location.href = "mailto:info@epicred.in"
            return "mailto:info@epicred.in"
        }
        // }
    }
    const handleDashboardToggle = (name: string) => {
        if (name === 'Login as Agent') {
            // router.push('https://agent.epicred.in/')
            return 'https://agent.epicred.in/'
        }
    }
    const handleServiceClick = (name: string) => {
        onClose(false);
        // if (typeof window !== "undefined") {
        //     window.location.href = `/services/${name.split(' ').join('-').toLowerCase()}`
        // }
        return `/services/${name.split(' ').join('-').toLowerCase()}`
    }
    return (
        <Box
            sx={{ width: "100%", position: "relative" }}
            role="presentation"
            // onClick={onClose}
            onKeyDown={onClose(false)}
        >
            <div className="py-12 px-14 flex justify-center items-center">
                <Image src={Logo} alt="logo" width={196} height={96} className='h-auto w-auto' />
                <CloseIcon fontSize='large' className="text-neutral-400 w-6 h-6 border border-neutral-400 rounded-lg  absolute top-4 right-4" onClick={onClose(false)} />
            </div>
            <hr></hr>
            <div className="py-9 px-2.5 flex flex-col justify-between h-full">
                <div>
                    {navContent.map((menuItem, index) => (
                        <React.Fragment key={index}>
                            <ListItem disablePadding onClick={() => handleItemClick(index)} className={`${openIndex === index ? "border-secondary-50 border-b" : ""} p-2 mb-2`}>
                                <div className={`flex justify-between items-center w-full `}>
                                    <div className='!font-sarabun text-xl ' >{menuItem.name} </div>
                                    {openIndex === index ? <ExpandLess fontSize='large' className='text-[#969696]' /> : <ExpandMore fontSize='large' className='text-[#969696]' />}
                                </div>
                            </ListItem>
                            <Collapse in={openIndex === index} timeout="auto" unmountOnExit>
                                <List component="div" disablePadding className='max-h-[400px] overflow-y-scroll'>
                                    {menuItem.categories?.map((category, catIndex) => (
                                        <div key={catIndex} className="px-4">
                                            <ListItem disablePadding>
                                                <ListItemButton>
                                                    <Typography variant="subtitle1" sx={{ color: "#969696", fontSize: "16px !important", mb: "16px", fontFamily: 'Sarabun' }}>
                                                        {category.name}
                                                    </Typography>
                                                </ListItemButton>
                                            </ListItem>
                                            {category.subItems.map((subItem, subIndex) => (
                                                <Link href={menuItem.name === "Loans" ? handleOnClickToggle(category.name === "OUR LENDING PARTNERS" ? `Bank/${subItem.name}` : `Country-Page/${subItem.name}`) : handleOnClickToggle(subItem.name)}>
                                                    <ListItem key={subIndex} disablePadding >
                                                        <ListItemButton className='flex items-center'>
                                                            <ListItemIcon>
                                                                <Image src={subItem.icon} alt="icon" width={20} height={20} />
                                                            </ListItemIcon>
                                                            <div className='!font-sarabun ' >{subItem.name}</div>
                                                        </ListItemButton>
                                                    </ListItem>
                                                </Link>
                                            ))}
                                        </div>
                                    ))}
                                    {!menuItem.categories && menuItem.subItems.map((subItem, subIndex) => (
                                        <Link href={menuItem.name === "Contact" ? handleContactToggle(subIndex) || '/' : menuItem.name === "Dashboard" ? handleDashboardToggle(subItem.name) || '/' : menuItem.name === "Our Services" ? handleServiceClick(subItem.name) || '/' : handleOnClickToggle(subItem.name) || '/'}>
                                            <ListItem key={subIndex} disablePadding className="!px-4">
                                                <ListItemButton className='flex items-center'>
                                                    <ListItemIcon>
                                                        <Image src={subItem.icon} alt="icon" width={20} height={20} />
                                                    </ListItemIcon>
                                                    <div className='!font-sarabun' >{subItem.name} </div>
                                                </ListItemButton>
                                            </ListItem>
                                        </Link>
                                    ))}
                                </List>
                            </Collapse>
                        </React.Fragment>
                    ))}
                </div>
                <div className='flex justify-center w-full'>
                    <button className="shin bg-custom-effect hover:scale-105 transition-custom rounded-lg text-white text-base w-64 py-4 font-bold" onClick={() => window.location.href = '/auth'}>
                        Apply Now
                    </button>
                </div>
            </div>
        </Box>
    );
};

export default DrawerContent;
