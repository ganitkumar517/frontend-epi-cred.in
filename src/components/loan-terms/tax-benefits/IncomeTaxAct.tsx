import React from "react";

const IncomeTaxAct = () => {

    return (
        <div className="flex flex-col gap-6 justify-center px-4 md:px-10 lg:px-20  ">
            <h2 className="md:text-xl lg:text-2xl text-base   font-bold text-center">
                What Is Section 80E of the
                <span className="text-gradient"> Income Tax Act?</span>
            </h2>
            <p className="md:text-sm text-xs  font-light">
                Section 80E of the Income Tax Act, 1961, provides education loan tax benefits to individuals who are repaying interest on a loan taken for higher education. This section is designed to ease the financial burden of higher education by enabling the borrowers to get deductions on interest paid towards the educational loan.
            </p>
            <p className="md:text-sm text-xs  font-light">
                Whether you are a student or a parent who has borrowed a loan for your child's education, Section 80E provides a worthwhile education loan income tax relief that will decrease your taxable income.
            </p>
            <div className="flex flex-col justfiy-center items-center">
                <button
                    className="shin bg-custom-effect p-2 w-[160px] sm:w-[600px] rounded-lg text-white font-bold hover:scale-105 transition-custom"
                >
                    Talk To Our Expert
                </button>
            </div>
        </div>
    );
};

export default IncomeTaxAct;