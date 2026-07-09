"use client";

import React, { useState } from "react";
import { Lock, User } from "lucide-react";
import { useRouter } from "next/navigation";

export default function LoginForm() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setErrorMessage("");

    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        // Save the dynamic token to cookies (expires in 7 days, accessible across the app)
        document.cookie = `executive_token=${data.token}; path=/; max-age=${60 * 60 * 24 * 7}; SameSite=Strict; Secure`;
        document.cookie = `executive_email=${email}; path=/; max-age=${60 * 60 * 24 * 7}; SameSite=Strict; Secure`;
        
        // Also save to localStorage as a fallback/client-side preference
        localStorage.setItem("executive_token", data.token);

        // ADD Email to localStorage:
        localStorage.setItem("executive_email", email);
        
        // Redirect to dashboard
        router.push("/");
      } else {
        // Show the error message from the API
        setErrorMessage(data.message || "Authentication failed.");
        setIsLoading(false);
      }
    } catch (error) {
      setErrorMessage("An error occurred connecting to the server.");
      setIsLoading(false);
    }
  };

  return (
    <div className="rounded-lg border border-[#e2e2e2] overflow-hidden flex flex-col w-full transition-all duration-300">
      
      

      <div className="p-6 md:p-8 flex flex-col items-center">
        
        {/* Exact Replica of the Dashboard Logo */}
        <div className="flex flex-col items-center justify-center -space-y-1 mb-6 md:mb-8 cursor-default text-[#545454]">
          <span className="text-[32px] md:text-[38px] font-normal tracking-wide leading-none">
            oz<span className="italic">é</span>e
          </span>
          <span className="text-[9px] md:text-[10px] font-light tracking-[0.15em] text-[#888] uppercase">
            Salon & Spa
          </span>
        </div>

        <h2 className="text-[15px] md:text-[17px] font-extrabold text-[#111] tracking-wide text-center leading-snug mb-1">
          Executive Dashboard
        </h2>
        <p className="text-[11px] md:text-[12px] font-medium text-[#777] mb-6 md:mb-8 text-center">
          Enter your credentials to access financial performance data.
        </p>

        {/* Error Message Display */}
        {errorMessage && (
          <div className="w-full mb-4 p-2.5 bg-red-50 border border-red-200 text-red-600 text-[11px] md:text-[12px] font-semibold text-center rounded-[4px]">
            {errorMessage}
          </div>
        )}

        <form onSubmit={handleSubmit} className="w-full flex flex-col gap-4 md:gap-5">
          
          {/* Email Input */}
          <div className="flex flex-col gap-1.5">
            <label className="text-[10px] md:text-[11px] font-bold text-[#555] uppercase tracking-wider">
              Email / Username
            </label>
            <div className="relative">
              <div className="absolute left-3 top-1/2 -translate-y-1/2 text-[#888]">
                <User size={16} />
              </div>
              <input
                type="text"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="boss@mic.com.sa"
                className="w-full border border-[#e2e2e2] bg-[#fdfdfd] rounded-[4px] pl-10 pr-3 py-2.5 text-[12px] md:text-[13px] text-[#333] font-medium outline-none focus:border-[#295c55] focus:bg-white transition-colors  placeholder:text-[#a3a3a3]"
              />
            </div>
          </div>

          {/* Password Input */}
          <div className="flex flex-col gap-1.5">
            
            <div className="relative">
              <div className="absolute left-3 top-1/2 -translate-y-1/2 text-[#888]">
                <Lock size={16} />
              </div>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full border border-[#e2e2e2] bg-[#fdfdfd] rounded-[4px] pl-10 pr-3 py-2.5 text-[12px] md:text-[13px] text-[#333] font-medium outline-none focus:border-[#295c55] focus:bg-white transition-colors  placeholder:text-[#a3a3a3]"
              />
            </div>
          </div>

          

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-[#545454] hover:bg-[#3a3a3a] cursor-pointer text-white font-bold text-[13px] md:text-[14px] tracking-wide py-3 rounded-[4px] shadow-sm transition-all duration-200 flex items-center justify-center mt-2 disabled:opacity-70 disabled:cursor-not-allowed"
          >
            {isLoading ? (
              <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
            ) : (
              "Sign In"
            )}
          </button>
        </form>

        {/* Footer Meta Data */}
        <div className="mt-8 pt-4 border-t border-dotted border-[#e2e2e2] w-full text-center">
          <span className="text-[9px] md:text-[10px] font-semibold text-[#888]">
            Secure Access Portal • V. 2026.1
          </span>
        </div>

      </div>
    </div>
  );
}