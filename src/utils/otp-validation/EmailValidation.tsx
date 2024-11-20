"use client";

import { useEffect } from "react";

interface EmailValidationProps {
    setEmailVerified: any;
    formik: any;
}

const EmailValidation: React.FC<EmailValidationProps> = ({ setEmailVerified, formik }) => {

    useEffect(() => {
        // Dynamically load the external script
        const script = document.createElement("script");
        script.src = "https://www.phone.email/verify_email_v1.js";
        script.async = true;
        document.body.appendChild(script);

        // Define the global listener function
        (window as any).phoneEmailReceiver = (userObj: { user_json_url: string }) => {
            const { user_json_url } = userObj;
            fetch(user_json_url).then((res) => res.json())  // Convert the response to JSON
                .then((response) => {
                    console.log(response, "this is data");
                    setEmailVerified(true);
                    formik.setValues((prev: any) => ({
                        ...prev,
                        email: response.user_email_id,
                    }))
                })
                .catch((err) => {
                    console.log("Error fetching data:", err);
                    alert("Error fetching data");
                });
        };

        return () => {
            // Clean up script and global function on component unmount
            document.body.removeChild(script);
            delete (window as any).phoneEmailReceiver;
        };
    }, []);

    return (
        <div>
            {/* Email verification button */}
            <div className="pe_verify_email" data-client-id="11839860467900840108"></div>

            {/* Styling for the button */}
            <style>{`
        .pe_verify_email {
          position: static !important;
          display: block !important;
        }
        .pe_verify_email button {
          background-image: linear-gradient(90deg, #DA00FF 0%, #4479CE 100%);
          color: #fff;
          height: 48px;
        }
      `}</style>
        </div>
    );
}
export default EmailValidation;