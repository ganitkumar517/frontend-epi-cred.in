import React, { useEffect, useState } from 'react';

interface PhoneValidationProps {
    setMobileVerified: any;
    formik: any;
    phoneNumber: any;
}

const PhoneValidationDialog: React.FC<PhoneValidationProps> = ({ setMobileVerified, formik, phoneNumber }) => {
    const [userId, setUserId] = useState('');

    const loadScript = () => {
        const script = document.createElement('script');
        script.src = 'https://www.phone.email/sign_in_button_v1.js';
        script.async = true;
        document.body.appendChild(script);

        (window as any).phoneEmailListener = (userObj: { user_json_url: string }) => {
            const { user_json_url } = userObj;
            fetch(user_json_url)
                .then((res) => res.json())
                .then((response) => {
                    setMobileVerified(true);
                    formik.setValues((prev: any) => ({
                        ...prev,
                        phoneNumber: response.user_phone_number,
                    }));
                })
                .catch(() => alert('Error fetching data'));
        };
    };

    useEffect(() => {
        setUserId(`11131790726446293941&user_phone_no=${phoneNumber}`);
    }, [phoneNumber]);

    useEffect(() => {
        if (userId) {
            loadScript();

            let attempts = 0;
            const interval = setInterval(() => {
                const btn = document.querySelector<HTMLButtonElement>('.pe_signin_button button');
                if (btn) {
                    btn.textContent = 'Verify';
                    btn.disabled = !phoneNumber;
                    btn.style.cursor = phoneNumber ? 'pointer' : 'not-allowed';
                    btn.style.opacity = phoneNumber ? '1' : '0.6';
                    clearInterval(interval);
                }
                if (attempts > 10) clearInterval(interval);
                attempts++;
            }, 500);

            return () => {
                const existingScript = document.querySelector(`script[src="https://www.phone.email/sign_in_button_v1.js"]`);
                if (existingScript) document.body.removeChild(existingScript);
                delete (window as any).phoneEmailListener;
                clearInterval(interval);
            };
        }
    }, [userId]);


    return (
        <div>
            <div className="pe_signin_button" data-client-id={userId}></div>
            <style>{`
        .pe_signin_button {
          position: static !important;
        }
        .pe_signin_button button {
          background-image: linear-gradient(90deg, #DA00FF 0%, #4479CE 100%);
          color: #fff;
          height: 48px;
        }
        .pe_signin_button button:disabled {
          cursor: not-allowed;
          opacity: 0.6;
        }
      `}</style>
        </div>
    );
};

export default PhoneValidationDialog;
