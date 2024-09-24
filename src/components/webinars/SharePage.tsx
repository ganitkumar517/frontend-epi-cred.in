import React from "react";
import { Dialog, DialogContent, IconButton } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import Image from "next/image";
import logo from "../../../public/image/Logo.svg";
import mail from "../../../public/coast-of-living/ShareDialogue/mail.svg";
import fb from "../../../public/coast-of-living/ShareDialogue/fb.svg";
import whatsapp from "../../../public/coast-of-living/ShareDialogue/whatsapp.svg";
import twitter from "../../../public/coast-of-living/ShareDialogue/twitter.svg";
import linkedIn from "../../../public/coast-of-living/ShareDialogue/linkedIn.svg";
import copy from "../../../public/coast-of-living/ShareDialogue/copy.svg";

const shareUrls = {
  facebook: "https://www.facebook.com/sharer/sharer.php?u=",
  whatsapp: "https://wa.me/?text=",
  email: "mailto:?subject=Cost%20of%20Living%20Calculator&body=Check%20this%20out:%20",
  twitter: "https://twitter.com/intent/tweet?url=",
  linkedin: "https://www.linkedin.com/shareArticle?mini=true&url=",
};

interface SharePageProps {
  open: boolean;
  onClose: (value: boolean) => void;
}

const SharePage: React.FC<SharePageProps> = ({ open, onClose }) => {
  const currentUrl =
    typeof window !== "undefined" ? window.location.href : "";

  const handleShareClick = (platform: keyof typeof shareUrls) => {
    const url = shareUrls[platform];
    window.open(`${url}${encodeURIComponent(currentUrl)}`, "_blank");
  };

  const handleCopyClick = () => {
    navigator.clipboard.writeText(currentUrl);
    alert("URL copied to clipboard!");
  };

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="md">
      <DialogContent>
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
          <Image src={logo} alt="Logo" width={140} height={100} />
        </div>


        <p
          style={{
            textAlign: "center",
            fontSize: "20px",
            color: "#3A3A3A",
            maxWidth: "540px",
            fontWeight: "400",
            margin: "auto",
            marginTop: '40px'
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
            flexWrap: "wrap", // Ensures responsiveness on small screens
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
            <Image src={copy} alt="copy" />
          </IconButton>
        </div>
      </DialogContent>

      <style jsx>{`
        @media (max-width: 600px) {
          h1 {
            font-size: 24px;
            margin: 10px;
          }

          p {
            font-size: 16px;
            max-width: 90%;
          }

          .dialog-content {
            padding: 20px;
          }

          .MuiIconButton-root {
            width: 40px;
            height: 40px;
          }
        }

        @media (min-width: 600px) {
          .MuiIconButton-root {
            width: 50px;
            height: 50px;
          }
        }
      `}</style>
    </Dialog>
  );
};

export default SharePage;
