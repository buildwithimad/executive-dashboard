import React from "react";

interface SectionHeaderProps {
  title: string;
  type: "gauge" | "chart";
}

export default function SectionHeader({ title, type }: SectionHeaderProps) {
  return (
    <div className="mb-3 flex justify-center px-2 sm:px-0">
      <div className="relative flex min-h-[46px] w-full sm:w-[90%] xl:w-[75%] py-2 sm:py-0 items-center justify-center rounded-lg border border-[#e2e2e2] bg-white shadow-sm">
        <div className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 flex items-center justify-center text-[#222]">
          {type === "gauge" ? (
            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-[20px] h-[20px] sm:w-[26px] sm:h-[26px]">
              <path d="M3 17.5C3 12.5294 7.02944 8.5 12 8.5C16.9706 8.5 21 12.5294 21 17.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              <path d="M5.5 17.5C5.5 13.9101 8.41015 11 12 11C15.5899 11 18.5 13.9101 18.5 17.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeDasharray="2 3" />
              <path d="M12 17.5L15 12" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M9.5 18H14.5V20.5H9.5V18Z" fill="white" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
              <circle cx="12" cy="17.5" r="1.5" fill="currentColor" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-[20px] h-[20px] sm:w-[24px] sm:h-[24px]">
              <path d="M5 16V20" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              <path d="M12 11V20" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              <path d="M19 14V20" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              <path d="M3 14L9 7L14 11L21 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          )}
        </div>
        <h2 className="text-[14px] sm:text-[17px] font-extrabold text-[#111] tracking-wide text-center leading-snug px-10 sm:px-14">
          {title}
        </h2>
        <div className="absolute right-3 sm:right-3.5 top-1/2 -translate-y-1/2 h-[18px] sm:h-[22px] w-[4px] sm:w-[5px] rounded-[2px] bg-[#d1d1d1]" />
      </div>
    </div>
  );
}