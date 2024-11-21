import React from 'react';
import { termsAndConditionsData } from './constant';

const formatContent = (text: string) => {
    const emailRegex = /\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Z|a-z]{2,}\b/;
    const epicredRegex = /Epicred/g;

    return text.split(/(\bEpicred\b|\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Z|a-z]{2,})/).map((part, index) => {
        if (epicredRegex.test(part)) {
            return (
                <strong key={index} className="font-bold">
                    {part}
                </strong>
            );
        }
        if (emailRegex.test(part)) {
            return (
                <a
                    key={index}
                    href={`mailto:${part}`}
                    className="text-blue-600 underline"
                >
                    {part}
                </a>
            );
        }
        return part;
    });
};

const TermsAndConditions = () => {
    return (
        <div className="max-w-[926px] mx-auto p-8 text-[#3A3A3A] text-justify">
            <h1 className="text-4xl font-bold mb-10 text-center">Terms and Conditions</h1>
            <p className="mb-6">{formatContent(termsAndConditionsData.introduction)}</p>

            {termsAndConditionsData.terms.map((term, index) => (
                <div key={index} className="mb-8">
                    <h2 className="text-2xl font-bold mb-4">{term.title}</h2>
                    {term.content.map((point, idx) => (
                        <p key={idx} className="mb-4">
                            {formatContent(point)}
                        </p>
                    ))}
                </div>
            ))}
        </div>
    );
};

export default TermsAndConditions;
