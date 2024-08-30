import jwt_decode from "jwt-decode";
const isLoggedIn = () => localStorage.getItem("token");
const getAccessToken = () => localStorage.getItem("token");
const getProfilePic = () => localStorage.getItem("userImage");
const updateProfilePic = (url) => localStorage.setItem("userImage", url)
const logOut = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("refresh");
    window.location.reload();
};

const getTokenData = () => {
    const token = localStorage.getItem("token");
    return getDataByToken(token);
};

const getDataByToken = (token) => {
    if (!token) {
        return { isError: true };
    }
    try {
        if (token) {
            let decoded = jwt_decode(token);
            return { decoded, isError: false };
        }
    } catch (err) {
        logOut();
        return { decoded: {}, isError: true };
    }
};

export { isLoggedIn, logOut, getTokenData, getDataByToken, getAccessToken, getProfilePic, updateProfilePic };
