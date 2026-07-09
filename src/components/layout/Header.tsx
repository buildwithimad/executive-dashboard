"use client";

import { Menu, PanelLeftClose, PanelLeftOpen, LogOut } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

interface HeaderProps {
  collapsed: boolean;
  setCollapsed: React.Dispatch<React.SetStateAction<boolean>>;
  mobileOpen: boolean;
  setMobileOpen: React.Dispatch<React.SetStateAction<boolean>>;
}

export default function Header({
  collapsed,
  setCollapsed,
  mobileOpen,
  setMobileOpen,
}: HeaderProps) {
  const router = useRouter();
  
  // --- Dynamic Date State ---
  const [currentDate, setCurrentDate] = useState<string>("Loading...");

  // Set the date only on the client to prevent Next.js hydration errors
  useEffect(() => {
    const today = new Date();
    // Formats as DD/MM/YYYY. You can change 'en-GB' to 'en-US' for MM/DD/YYYY
    const formattedDate = new Intl.DateTimeFormat('en-GB', {
      day: 'numeric',
      month: 'numeric',
      year: 'numeric'
    }).format(today);
    
    setCurrentDate(formattedDate);
  }, []);

  // --- Secure Logout Handler ---
  const handleLogout = () => {
    // 1. Clear the token by setting max-age to 0 and matching the exact security flags used during creation
    document.cookie = "executive_token=; path=/; max-age=0; SameSite=Strict; Secure";
    
    // 2. Clear the fallback from localStorage
    localStorage.removeItem("executive_token");
    
    // 3. Force a hard reload to the login page so middleware intercepts securely
    window.location.href = "/login";
  };

  return (
    <header className="relative flex w-full items-center justify-between bg-[#545454] border-y-[6px] border-black px-3 md:px-4 py-2 text-white min-h-[56px] md:min-h-[64px] md:mt-2">
      
      {/* --- LEFT SECTION: Toggles & Branding --- */}
      <div className="flex items-center gap-2 sm:gap-4 md:gap-6 z-10 shrink-0">
        
        {/* Sidebar Toggle Controls */}
        <div className="flex items-center gap-2 md:gap-3">
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden cursor-pointer hover:text-gray-300 transition-colors p-1 -ml-1"
          >
            <Menu className="w-[20px] h-[20px] sm:w-[24px] sm:h-[24px]" />
          </button>
          <button
            onClick={() => setCollapsed(!collapsed)}
            className="hidden lg:block cursor-pointer hover:text-gray-300 transition-colors"
          >
            {collapsed ? (
              <PanelLeftOpen size={24} />
            ) : (
              <PanelLeftClose size={24} />
            )}
          </button>
        </div>

        {/* Logo and Language Toggle */}
        <div className="flex items-center gap-2.5 sm:gap-4 md:gap-5">
          {/* CSS-recreated Logo */}
          <div className="flex flex-col items-center justify-center -space-y-1 mt-1 cursor-default">
            <span className="text-[20px] sm:text-[24px] md:text-[28px] font-normal tracking-wide leading-none">
              oz<span className="italic">é</span>e
            </span>
            <span className="text-[6px] sm:text-[7px] md:text-[8px] font-light tracking-[0.15em] text-gray-200 uppercase">
              Salon & Spa
            </span>
          </div>
          
          
        </div>
      </div>

      {/* --- CENTER SECTION: Title --- */}
      <div className="absolute inset-x-0 flex items-center justify-center pointer-events-none hidden md:flex px-4">
        <h1 className="text-[14px] lg:text-[20px] xl:text-[26px] font-bold tracking-wide text-white drop-shadow-sm whitespace-nowrap truncate max-w-[40vw] lg:max-w-none">
          Executive Financial & Performance Dashboard
        </h1>
      </div>

      {/* --- RIGHT SECTION: Metadata, Help & Logout --- */}
      <div className="flex items-center gap-2.5 sm:gap-3 md:gap-4 z-10 shrink-0">
        
        {/* Data State Info (Now fully dynamic) */}
        <div className="hidden sm:flex flex-col items-end justify-center leading-tight">
          <span className="text-[8px] sm:text-[9px] md:text-[11px] font-semibold text-gray-100">
            State of data:
          </span>
          <span className="text-[11px] sm:text-[12px] md:text-[14px] font-bold tracking-wide">
            {currentDate}
          </span>
        </div>
        
        {/* Action Buttons Group */}
        <div className="flex items-center gap-2">
          {/* Custom Help / Info Icon */}
          <button className="flex h-[26px] w-[26px] sm:h-[32px] sm:w-[32px] md:h-[38px] md:w-[38px] cursor-pointer items-center justify-center rounded-full border-[1.5px] border-[#C8B28C] text-[#C8B28C] hover:bg-[#C8B28C] hover:text-[#545454] transition-all duration-200 shrink-0">
            <span className="text-[16px] sm:text-[18px] md:text-[22px] font-medium leading-none pb-[1px] md:pb-[2px]">?</span>
          </button>

          {/* Secure Logout Button */}
          <button 
            onClick={handleLogout}
            title="Secure Logout"
            className="flex h-[26px] w-[26px] sm:h-[32px] sm:w-[32px] md:h-[38px] md:w-[38px] cursor-pointer items-center justify-center rounded-full border-[1.5px] border-[#e2e2e2] text-[#e2e2e2] hover:bg-[#e2e2e2] hover:text-[#c92a2a] hover:border-transparent transition-all duration-200 shrink-0"
          >
            <LogOut className="w-[12px] h-[12px] sm:w-[14px] sm:h-[14px] md:w-[18px] md:h-[18px] ml-[2px]" />
          </button>
        </div>
      </div>

    </header>
  );
}