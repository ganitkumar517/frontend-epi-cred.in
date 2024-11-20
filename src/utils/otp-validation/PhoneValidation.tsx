import React, { useEffect } from 'react';
interface PhoneValidationProps {
    setMobileVerified: any;
    formik: any;
}
const PhoneValidation: React.FC<PhoneValidationProps> = ({ setMobileVerified, formik }) => {
    useEffect(() => {
        // Dynamically load the external script
        const script = document.createElement('script');
        script.src = 'https://www.phone.email/sign_in_button_v1.js';
        script.async = true;
        document.body.appendChild(script);

        // Define the global listener function
        (window as any).phoneEmailListener = (userObj: { user_json_url: string }) => {
            const { user_json_url } = userObj;
            fetch(user_json_url).then((res) => res.json())  // Convert the response to JSON
                .then((response) => {
                    console.log(response, "this is data");
                    setMobileVerified(true);
                    formik.setValues((prev: any) => ({
                        ...prev,
                        phoneNumber: response.user_phone_number,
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
            delete (window as any).phoneEmailListener;
        };
    }, []);

    return (
        <div>
            {/* Phone validation button */}
            <div className="pe_signin_button" data-client-id="11839860467900840108"></div>

            {/* Styling for the button */}
            <style>{`
        .pe_signin_button {
          position: static !important;
        }
        .pe_signin_button button {
          background-image: linear-gradient(90deg, #DA00FF 0%, #4479CE 100%);
          color: #fff;
          height: 48px;
        }
      `}</style>
        </div>
    );
};

export default PhoneValidation;
