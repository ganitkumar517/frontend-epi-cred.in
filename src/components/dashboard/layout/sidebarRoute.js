import profileIcon from "../../../../public/dashboard/profile.svg";
import dashboardIcon from '../../../../public/dashboard/dashboard.svg'
import servicesIcon from '../../../../public/dashboard/services.svg'
import toolsIcon from '../../../../public/dashboard/tools.svg'
import trackServicesIcon from '../../../../public/dashboard/track-services.svg'
import documentsIcon from '../../../../public/dashboard/documents.svg'
import LogoutIcon from '../../../../public/dashboard/logout-icon.svg'
import BlogIcon from '../../../../public/dashboard/blog-icon.svg'

export const sideBarRoute = [
    {
        name: "Dashboard",
        path: "/dashboard",
        id: "users",
        icon: dashboardIcon,
        roles: ["User", "Admin"],
    },
    {
        name: "Services",
        path: "/dashboard/services",
        id: "users",
        icon: servicesIcon,
        roles: ["User", "Admin"],
    },
    {
        name: "Tools",
        path: "/dashboard/tools",
        id: "users",
        icon: toolsIcon,
        roles: ["User", "Admin"],
    },
    {
        name: "Blog",
        path: "/dashboard/blog",
        id: "users",
        icon: BlogIcon,
        roles: ["User", "Admin"],
    },
    // {
    //     name: "Track Services",
    //     path: "/dashboard/track-services",
    //     id: "users",
    //     icon: trackServicesIcon,
    //     roles: ["User", "Admin"],
    // },
    {
        name: "Documents",
        path: "/dashboard/documents",
        id: "users",
        icon: documentsIcon,
        roles: ["User", "Admin"],
    },
    {
        name: "Profile",
        path: "/dashboard/profile",
        id: "users",
        icon: profileIcon,
        roles: ["User", "Admin"],
    },
    {
        name: "Log Out",
        path: "/dashboard/profile",
        id: "users",
        icon: LogoutIcon,
        roles: ["User", "Admin"],
    },
];
