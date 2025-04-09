// import profileIcon from "../../../../public/profile-side.svg";
import dashboardIcon from '../../../../public/dashboard/dashboard-side.svg'
// import servicesIcon from '../../../../public/services.svg'

// import trackServicesIcon from '../../../../public/earning-side.svg'
// import documentsIcon from '../../../../public/documents.svg'
import LogoutIcon from '../../../../public/dashboard/logout-icon.svg'

export const sideBarRoute = [
    {
        name: "Leads",
        path: "/admin/leads",
        id: "users",
        icon: dashboardIcon,
        roles: ["Admin"],
    },
    {
        name: "Agent",
        path: "/admin/agent",
        id: "agent",
        icon: dashboardIcon,
        roles: ["Admin"],
    },
    // {
    //     name: "Earnings",
    //     path: "/dashboard/earnings",
    //     id: "users",
    //     icon: trackServicesIcon,
    //     roles: ["User", "Admin"],
    // },
    // {
    //     name: "Profile",
    //     path: "/dashboard/profile",
    //     id: "users",
    //     icon: profileIcon,
    //     roles: ["User", "Admin"],
    // },
    // {
    //     name: "Help",
    //     path: "/dashboard/help",
    //     id: "users",
    //     icon: profileIcon,
    //     roles: ["User", "Admin"],
    // },
    {
        name: "Log Out",
        path: "/dashboard/logout",
        id: "users",
        icon: LogoutIcon,
        roles: ["User", "Admin"],
    },
];
