import userIcon from "../../../../public/image/Logo.svg";

export const sideBarRoute = [
    {
        name: "Users",
        path: "/dashboard/users",
        id: "users",
        icon: userIcon,
        roles: ["User", "Admin"],
    },
];
