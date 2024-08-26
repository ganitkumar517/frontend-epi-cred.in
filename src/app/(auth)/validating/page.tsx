"use client";
import { setToken } from "@/slices/authSlice";
import { useRouter } from "next/navigation";
import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

const Validating = () => {
  const dispatch = useDispatch();
  const router = useRouter();
  useEffect(() => {
    if (typeof window !== "undefined") {
      const urlParams = new URLSearchParams(window.location.search);
      const token = urlParams.get("token");
      if (token) {
        localStorage.setItem("token", token);
        dispatch(setToken(token));
        router.push("/dashboard");
      } else {
        console.error("Token not found in URL");
        router.push("/error");
      }
    }
  }, []);

  return (
    <div className="flex w-full h-screen items-center justify-center">
      <p className="text-5xl">Validating...</p>
    </div>
  );
};

export default Validating;