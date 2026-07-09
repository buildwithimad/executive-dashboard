import React from "react";

interface ShareCardProps {
  title: string;
  value: number;
  mt?: boolean;
}

export default function ShareCard({ title, value, mt }: ShareCardProps) {
  const parts = title.split(" of ");
  return (
    <div className={`text-center flex flex-col items-center ${mt ? "mt-1" : ""}`}>
      <span className="text-[11px] font-bold text-[#333] leading-tight block mb-1 underline decoration-gray-500 underline-offset-2">
        {parts[0]}
        <br />
        of {parts[1]}
      </span>
      <div className="bg-[#5c5d5f] w-[130px] text-white text-[28px] font-bold py-1.5 rounded-[5px] shadow-sm">
        {value} %
      </div>
    </div>
  );
}