"use client";

import { Menu, PanelLeftClose, PanelLeftOpen } from "lucide-react";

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
  return (
    <header className="relative flex w-full items-center justify-between bg-[#545454] border-y-[6px] border-black px-4 py-2 text-white min-h-[64px] mt-2">
      
      {/* --- LEFT SECTION: Toggles & Branding --- */}
      <div className="flex items-center gap-6 z-10">
        
        {/* Sidebar Toggle Controls (Existing Logic) */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden hover:text-gray-300 transition-colors"
          >
            <Menu size={24} />
          </button>
          <button
            onClick={() => setCollapsed(!collapsed)}
            className="hidden lg:block hover:text-gray-300 transition-colors"
          >
            {collapsed ? (
              <PanelLeftOpen size={24} />
            ) : (
              <PanelLeftClose size={24} />
            )}
          </button>
        </div>

        {/* Logo and Language Toggle */}
        <div className="flex items-center gap-5">
          {/* CSS-recreated Logo */}
          <div className="flex flex-col items-center justify-center -space-y-1 mt-1 cursor-default">
            <span className="text-[28px] font-normal tracking-wide leading-none">
              oz<span className="italic">é</span>e
            </span>
            <span className="text-[8px] font-light tracking-[0.15em] text-gray-200 uppercase">
              Salon & Spa
            </span>
          </div>
          
          {/* AR Box */}
          <div className="bg-white text-[#545454] font-bold text-[15px] px-2.5 py-0.5 flex items-center justify-center cursor-pointer hover:bg-gray-100 transition-colors">
            AR
          </div>
        </div>
      </div>

      {/* --- CENTER SECTION: Title --- */}
      {/* Absolute positioning ensures perfect centering regardless of left/right element widths */}
      <div className="absolute inset-x-0 flex items-center justify-center pointer-events-none hidden md:flex">
        <h1 className="text-[26px] font-bold tracking-wide text-white drop-shadow-sm whitespace-nowrap">
          Executive Financial & Performance Dashboard
        </h1>
      </div>

      {/* --- RIGHT SECTION: Metadata & Help --- */}
      <div className="flex items-center gap-4 z-10">
        
        {/* Data State Info */}
        <div className="flex flex-col items-end justify-center leading-tight">
          <span className="text-[11px] font-semibold text-gray-100">
            State of data:
          </span>
          <span className="text-[14px] font-bold tracking-wide">
            1/11/2026
          </span>
        </div>
        
        {/* Custom Help / Info Icon */}
        <button className="flex h-[38px] w-[38px] items-center justify-center rounded-full border-[1.5px] border-[#C8B28C] text-[#C8B28C] hover:bg-[#C8B28C] hover:text-[#545454] transition-all duration-200">
          <span className="text-[22px] font-medium leading-none pb-[2px]">?</span>
        </button>
      </div>

    </header>
  );
}