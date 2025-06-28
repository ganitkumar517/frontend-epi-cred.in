import React from "react";

const LoanDisbursement = () => {

    return (
        <div className="flex flex-col gap-6 justify-center px-4 md:px-10 lg:px-20  ">
            <h2 className="md:text-xl lg:text-2xl text-base   font-bold text-center">
                What is a Loan Disbursement
                <span className="text-gradient"> Letter and Why is it Important?</span>
            </h2>
            <p className="md:text-sm text-xs  font-light">
                A loan disbursement letter is an official letter that the lender drafts to confirm the loan disbursement terms. It states the disbursement value, the beneficiary most often being the institution of education, the payment method, and specifies the time of disbursement. It is a formal document and crucial for the borrower as well as the institution because it is a point of clarity and transparency in financial disbursement.
            </p>
            <h2 className="md:text-xl lg:text-2xl text-base mt-6  font-bold text-center">
                Loan Disbursement Letter
                <span className="text-gradient"> Format with Example</span>
            </h2>
            <p className="md:text-sm text-xs  font-light">Here's a sample format:</p>
            <div>
                <div className="p-6 bg-[#4479CE1A] rounded-lg shadow-md border border-[#4479CE]">
                    {/* Subject Line */}
                    <h2 className="text-lg font-bold text-blue-600 uppercase mb-4">
                        Subject: Request for Education Loan Disbursement
                    </h2>

                    {/* Recipient Details */}
                    <div className="mb-4">
                        <p className="text-sm text-gray-700">
                            To [Bank Manager's Name]
                        </p>
                        <p className="text-sm text-gray-700">
                            Bank Name: [Bank Name]
                        </p>
                        <p className="text-sm text-gray-700">
                            Branch: [Branch Address]
                        </p>
                    </div>

                    {/* Salutation */}
                    <p className="text-sm text-gray-700 mb-4">
                        Dear Sir/Madam,
                    </p>

                    {/* Body Content */}
                    <p className="text-sm text-gray-700 mb-4">
                        I am writing to request the disbursement of my education loan (Loan Account Number: [Your Loan Account Number]) sanctioned for my studies at [University Name]. As per the fee structure provided by the university, I request the disbursed amount to be transferred to the university’s account as detailed below:
                    </p>

                    {/* University and Bank Details */}
                    <div className="mb-4">
                        <p className="text-sm text-gray-700">
                            University Name: [University Name]
                        </p>
                        <p className="text-sm text-gray-700">
                            Bank Name: [University’s Bank Name]
                        </p>
                        <p className="text-sm text-gray-700">
                            Account Number: [University’s Account Number]
                        </p>
                        <p className="text-sm text-gray-700">
                            IFSC Code: [IFSC Code]
                        </p>
                    </div>

                    {/* Additional Info */}
                    <p className="text-sm text-gray-700 mb-4">
                        I have attached the fee structure and admission letter for your reference.
                    </p>

                    {/* Closing */}
                    <p className="text-sm text-gray-700 mb-4">
                        Thank you for your assistance.
                    </p>

                    {/* Signature */}
                    <p className="text-sm text-gray-700 mb-4">
                        Sincerely,
                    </p>
                    <p className="text-sm text-gray-700">
                        [Your Name]
                    </p>
                    <p className="text-sm text-gray-700">
                        [Your Contact Information]
                    </p>

                    {/* Watermark (Simulated as Text) */}
                    <div className="absolute top-1/2 right-10 transform -rotate-45 opacity-20 text-4xl text-blue-500 pointer-events-none">
                        E
                    </div>
                </div>
            </div>
            <p className="md:text-sm text-xs  font-light"><span className="font-bold">→  Note:</span> Always check with your bank for any specific requirements or formats they may have.</p>

        </div>
    );
};

export default LoanDisbursement;