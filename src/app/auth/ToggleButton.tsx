import React, { useEffect, useState } from "react";
import "./ColorModeToggle.css"; // Import your CSS file


const ColorModeToggle: React.FC = ({ type, setType   }) => {
  const [isSignUp, setIsSignUp] = useState(false);
  
  useEffect(() => {
    if(typeof window !== "undefined"){
    const params = new URLSearchParams(window.location.search);
  const login = params.get("login");
    if (login === "true") {
      setIsSignUp(false);
      setType("signIn");
    } else {
      setIsSignUp(true);
      setType("signUp");
    }
  }
  }, [type]);

  const handleModeChange = () => {
    const newType = isSignUp ? "signIn" : "signUp";
    setType(newType);

    // Update the URL params
    if(typeof window !== "undefined"){
    const params = new URLSearchParams(window.location.search);
    if (newType === "signIn") {
      setIsSignUp(false);
      params.set("login", "true");
    } else {
      setIsSignUp(true);
      params.set("login", "false");
    }

    window.history.pushState(
      null,
      "",
      `${window.location.pathname}?${params.toString()}`
    );
  }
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
          className={`btn-color-mode-switch-inner ${
            isSignUp ? "signup" : "signin"
          }`}
          data-off="Sign In"
          data-on="Sign Up"
        ></span>
      </label>
    </div>
  );
};

export default ColorModeToggle;
