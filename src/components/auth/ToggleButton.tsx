import React, { useEffect, useState } from "react";
import "./ColorModeToggle.css"; // Import your CSS file

// Define prop types
interface ColorModeToggleProps {
  type: string;
  setType: (type: string) => void;
}

const ColorModeToggle: React.FC<ColorModeToggleProps> = ({ type, setType }) => {
  const [isSignUp, setIsSignUp] = useState(type === "signUp");

  useEffect(() => {
    if (typeof window !== "undefined") {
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
  }, [type, setType]);

  const handleModeChange = () => {
    const audio = new Audio("/auth/switch-sound.mp3");
    audio.play();
    const newType = isSignUp ? "signIn" : "signUp";
    setType(newType);
    setIsSignUp(!isSignUp);

    // Update the URL params
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      params.set("login", newType === "signIn" ? "true" : "false");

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
          aria-label="Mode toggle"
          id="mode"
          checked={isSignUp}
          onChange={handleModeChange}
        />
        <span
          className={`btn-color-mode-switch-inner ${isSignUp ? "signup" : "signin"}`}
          data-off="Sign In"
          data-on="Sign Up"
        ></span>
      </label>
    </div>
  );
};

export default ColorModeToggle;
