import React from "react";
import { Dialog, DialogContent, IconButton } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import FacebookIcon from "@mui/icons-material/Facebook";
import InstagramIcon from "@mui/icons-material/Instagram";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import EmailIcon from "@mui/icons-material/Email";
import TwitterIcon from "@mui/icons-material/Twitter";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import CopyIcon from "@mui/icons-material/FileCopy";
import logo from "../../../public/image/Logo.svg";
import Image from "next/image";

import mail from "../../../public/study-abroad/ShareDialogue/mail.svg"
import fb from "../../../public/study-abroad/ShareDialogue/fb.svg"
import whatsapp from "../../../public/study-abroad/ShareDialogue/whatsapp.svg"
import twitter from "../../../public/study-abroad/ShareDialogue/twitter.svg"
import linkedIn from "../../../public/study-abroad/ShareDialogue/linkedIn.svg"
import copy from "../../../public/study-abroad/ShareDialogue/copy.svg";

const shareUrls = {
    facebook: "https://www.facebook.com/sharer/sharer.php?u=",
    instagram: "https://www.instagram.com/",
    whatsapp: "https://wa.me/?text=",
    email:
        "mailto:?subject=Cost%20of%20Living%20Calculator&body=Check%20this%20out:%20",
    twitter: "https://twitter.com/intent/tweet?url=",
    linkedin: "https://www.linkedin.com/shareArticle?mini=true&url=",
};

const ShareDialogueBox = ({ open, onClose }) => {
    const currentUrl = window.location.href;

    const handleShareClick = (platform: any) => {
        window.open(
            `${shareUrls[platform]}${encodeURIComponent(currentUrl)}`,
            "_blank"
        );
    };

    const handleCopyClick = () => {
        navigator.clipboard.writeText(currentUrl);
        alert("URL copied to clipboard!");
    };

    return (
        <Dialog open={open} onClose={onClose} fullWidth maxWidth="md">
            <DialogContent className="">
                <IconButton
                    onClick={() => onClose(false)}
                    style={{
                        background: "#f1f1f1",
                        borderRadius: "50%",
                        position: "absolute",
                        top: "20px",
                        right: "20px",
                    }}
                >
                    <CloseIcon />
                </IconButton>
                <div
                    style={{
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "center",
                    }}
                >
                    <Image
                        src={logo}
                        alt="Logo"
                        style={{ width: "140px", height: "100px" }}
                    />
                </div>
                <h1
                    style={{
                        textAlign: "center",
                        marginTop: "20px",
                        fontSize: "31px",
                        color: "#E34731",
                        fontWeight: "700",
                        margin: "20px",
                    }}
                >
                    Cost of Living Calculator
                </h1>
                <p
                    style={{
                        textAlign: "center",
                        fontSize: "20px",
                        color: "#3A3A3A",
                        maxWidth: "540px",
                        fontWeight: "400",
                        margin: "auto",
                    }}
                >
                    Share this with your friends over email, blogs or social media
                    channels:
                </p>
                <div
                    style={{
                        display: "flex",
                        justifyContent: "center",
                        gap: "20px",
                        marginTop: "20px",
                        marginBottom: "20px",
                    }}
                >
                    <IconButton onClick={() => handleShareClick("email")}>
                        <Image src={mail} alt="mail" />
                    </IconButton>
                    <IconButton onClick={() => handleShareClick("facebook")}>
                        <Image src={fb} alt="fb" />
                    </IconButton>
                    <IconButton onClick={() => handleShareClick("whatsapp")}>
                        <Image src={whatsapp} alt="whatsapp" />
                    </IconButton>
                    <IconButton onClick={() => handleShareClick("twitter")}>
                        <Image src={twitter} alt="twitter" />
                    </IconButton>
                    <IconButton onClick={() => handleShareClick("linkedin")}>
                        <Image src={linkedIn} alt="linkedin" />
                    </IconButton>
                    <IconButton onClick={handleCopyClick}>
                        <Image src={copy} alt="mail" />
                    </IconButton>
                </div>
            </DialogContent>
        </Dialog>
    );
};

export default ShareDialogueBox;