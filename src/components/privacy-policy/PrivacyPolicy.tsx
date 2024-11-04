import React from 'react';
import { privacyPolicyData } from './constant'

const PrivacyPolicy = () => {
    return (
        <div className="max-w-[926px] mx-auto p-8 text-[#3A3A3A] text-justify ">
            <h1 className="text-4xl font-bold mb-10 text-center">Privacy Policy</h1>
            <p className="mb-6">{privacyPolicyData.introduction}</p>

            <h2 className="text-2xl font-bold mb-2">1. Information We Collect</h2>
            {Object.entries(privacyPolicyData.information_we_collect).map(
                ([key, value]) => (
                    <div key={key} className="mb-4">
                        <p className='mb-6'>{value}</p>
                    </div>
                )
            )}

            <h2 className="text-2xl font-bold mb-2">2. Use of Information</h2>
            <p className='mb-6'>{privacyPolicyData.use_of_information.purpose}</p>
            <p className='mb-6'>{privacyPolicyData.use_of_information.consent}</p>

            <h2 className="text-2xl font-bold mb-2">3. Information Sharing and Disclosure</h2>
            <p className="mb-6">{privacyPolicyData.information_sharing_and_disclosure.sharing_with_third_parties}</p>
            <p className="mb-6">{privacyPolicyData.information_sharing_and_disclosure.disclosure_scenarios}</p>

            <h2 className="text-2xl font-bold mb-2">4. Data Security</h2>
            {Object.entries(privacyPolicyData.data_security).map(([key, value]) => (
                <div key={key} className="mb-6">
                    <p>{value}</p>
                </div>
            ))}

            <h2 className="text-2xl font-bold mb-2">5. Third-Party Links</h2>
            <p className="mb-6">{privacyPolicyData.third_party_links}</p>

            <h2 className="text-2xl font-bold mb-2">6. Children's Privacy</h2>
            <p className="mb-6">{privacyPolicyData.children_privacy}</p>

            <h2 className="text-2xl font-bold mb-2">7. Changes to this Privacy Policy</h2>
            <p className="mb-6">{privacyPolicyData.changes_to_privacy_policy}</p>

            <h2 className="text-2xl font-bold mb-2">8. Contact Us</h2>
            <p className="mb-6">
                {privacyPolicyData.contact_us}{' '}
                <a href="mailto:epitomecredit@gmail.com" className="text-blue-600 underline">
                    epitomecredit@gmail.com
                </a>.
            </p>
        </div>
    );
};

export default PrivacyPolicy;
