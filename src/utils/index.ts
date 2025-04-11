import { jwtDecode } from "jwt-decode";
import toast from "react-hot-toast";

// Check if running in the browser
const isBrowser = typeof window !== "undefined";

// Check if user is logged in by verifying token presence
const isLoggedIn = (): boolean => isBrowser && !!localStorage.getItem("token");

// Get the access token from localStorage
const getAccessToken = (): string | null => {
    if (isBrowser) {
        return localStorage.getItem("token");
    }
    return null;
};

const getAdminAccessToken = (): string | null => {
    if (isBrowser) {
        return localStorage.getItem("AdminToken");
    }
    return null;
};


// Get the profile picture URL from localStorage
const getProfilePic = (): string | null => {
    if (isBrowser) {
        return localStorage.getItem("userImage");
    }
    return null;
};

const getAdminProfilePic = (): string | null => {
    if (isBrowser) {
        return localStorage.getItem("userImage");
    }
    return null;
};
// Update the profile picture URL in localStorage
const updateProfilePic = (url: string): void => {
    if (isBrowser) {
        localStorage.setItem("userImage", url);
    }
};

// Logout function to remove token, user image, and other data from localStorage
const logOut = (): void => {
    if (isBrowser) {
        localStorage.removeItem("token");
        localStorage.removeItem("refresh");
        localStorage.removeItem("userImage");
        localStorage.removeItem("user");
        toast.success('Logout successfully')
        window.location.href = "/auth"
    }
};

const logOutAdmin = (): void => {
    if (isBrowser) {
        localStorage.removeItem("AdminToken");
        localStorage.removeItem("AdminRefresh");
        localStorage.removeItem("isAdminLoggedIn");
        localStorage.removeItem("AdminUser");
        toast.success('Logout successfully')
        window.location.href = "/"
    }
};


const logOutAccess = (): void => {
    if (isBrowser) {
        localStorage.removeItem("token");
        localStorage.removeItem("refresh");
        localStorage.removeItem("userImage");
        localStorage.removeItem("user");
        toast.success('Logout successfully')
        window.location.href = "/"
    }
};
// Interface for decoded token data
interface TokenData {
    sub: string;
    name: string;
    email: string;
}

// Get decoded token data
const getTokenData = (): { decoded?: TokenData; isError: boolean } => {
    const token: string | null = isBrowser ? localStorage.getItem("token") : null;
    return getDataByToken(token);
};

// Decode token and handle errors
const getDataByToken = (token: string | null): { decoded?: TokenData; isError: boolean } => {
    if (!token) {
        return { isError: true };
    }

    try {
        const decoded = jwtDecode<TokenData>(token); // Use TokenData interface
        return { decoded, isError: false };
    } catch (err) {
        logOut();
        return { decoded: undefined, isError: true };
    }
};

export { isLoggedIn, logOut, getTokenData, getDataByToken, getAccessToken, getProfilePic, updateProfilePic, logOutAccess, logOutAdmin, getAdminAccessToken, getAdminProfilePic };
