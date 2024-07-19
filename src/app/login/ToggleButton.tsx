import React, { useState } from 'react';
import './ColorModeToggle.css'; // Import your CSS file

const ColorModeToggle: React.FC = ({ setType }) => {
    const [isSignUp, setIsSignUp] = useState(false);

    const handleModeChange = () => {
        setIsSignUp((prevMode) => !prevMode);
        setType((prev: string) => prev === "signIn" ? "signUp" : "signIn")
    };

    return (
        <div className="btn-container">
            <label className="switch btn-color-mode-switch" aria-label="Mode toggle">
                <input
                    type="checkbox"
                    name="mode"
                    id="mode"
                    checked={isSignUp}
                    onChange={handleModeChange}
                />
                <span
                    className={`btn-color-mode-switch-inner ${isSignUp ? 'signin' : 'signup'}`}
                    data-on="Sign In"
                    data-off="Sign Up"
                ></span>
            </label>
        </div>
    );
};

export default ColorModeToggle;