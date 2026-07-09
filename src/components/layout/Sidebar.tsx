"use client";

import { useState, useEffect } from "react";
import {
  LayoutDashboard,
  BarChart3,
  Users,
  Building2,
  Boxes,
  FileBarChart,
  Settings,
  MessageSquare,
  Calendar,
  CheckSquare,
  FolderOpen,
  Megaphone,
  Plug,
  HelpCircle,
  User,
} from "lucide-react";

interface SidebarProps {
  collapsed: boolean;
  mobileOpen: boolean;
  onClose: () => void;
}

const menu = [
  { name: "Dashboard", icon: LayoutDashboard },
  { name: "Analytics", icon: BarChart3 },
  { name: "HR", icon: Users },
  { name: "Finance", icon: Building2 },
  { name: "Inventory", icon: Boxes },
  { name: "Reports", icon: FileBarChart },
  { name: "Messages", icon: MessageSquare },
  { name: "Calendar", icon: Calendar },
  { name: "Tasks", icon: CheckSquare },
  { name: "Documents", icon: FolderOpen },
  { name: "Marketing", icon: Megaphone },
  { name: "Integrations", icon: Plug },
  { name: "Help Center", icon: HelpCircle },
  { name: "Settings", icon: Settings },
];

export default function Sidebar({
  collapsed,
  mobileOpen,
  onClose,
}: SidebarProps) {
  
  // --- Dynamic User State ---
  const [userEmail, setUserEmail] = useState<string>("Loading...");

  // Safely grab the email from document.cookie on the client side
  useEffect(() => {
    // Helper function to extract a specific cookie value by name
    const getCookie = (name: string): string | null => {
      if (typeof document === "undefined") return null;
      const value = `; ${document.cookie}`;
      const parts = value.split(`; ${name}=`);
      if (parts.length === 2) return parts.pop()?.split(";").shift() || null;
      return null;
    };

    // Try to get the dynamic executive email from cookies or local storage fallback
    const cookieEmail = getCookie("executive_email");
    const localStorageEmail = localStorage.getItem("executive_email");
    
    if (cookieEmail) {
      setUserEmail(decodeURIComponent(cookieEmail));
    } else if (localStorageEmail) {
      setUserEmail(localStorageEmail);
    } else {
      // Fallback default
      setUserEmail("boss@mic.com.sa");
    }
  }, []);

  return (
    <>
      {/* Mobile Overlay with backdrop blur for better UI */}
      {mobileOpen && (
        <div
          onClick={onClose}
          className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm lg:hidden transition-all duration-300"
        />
      )}

      <aside
        className={`
          fixed lg:static top-0 left-0 z-50
          h-[calc(100vh-8px)] md:mt-2 bg-[#545454] text-white
          flex flex-col border-y-[6px] border-black border-r border-[#3a3a3a]
          shadow-2xl lg:shadow-none
          transition-all duration-300 ease-in-out
          ${collapsed ? "w-0 border-none overflow-hidden" : "w-[260px]"}
          ${mobileOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}
        `}
      >
        
        {/* Navigation Menu */}
        <nav className="flex-1 overflow-y-auto overflow-x-hidden py-4 px-3 space-y-1">
          {menu.map((item) => {
            const Icon = item.icon;

            return (
              <button
                key={item.name}
                className="group flex w-full cursor-pointer items-center gap-4 rounded-md px-3 py-3 text-[15px] font-medium tracking-wide text-gray-200 transition-all duration-200 hover:bg-white/10 hover:text-white"
              >
                <Icon 
                  size={22} 
                  className="min-w-[22px] text-gray-400 group-hover:text-[#C8B28C] transition-colors duration-200" 
                />

                <span 
                  className={`whitespace-nowrap transition-opacity duration-200 ${
                    collapsed ? "opacity-0" : "opacity-100"
                  }`}
                >
                  {item.name}
                </span>
              </button>
            );
          })}
        </nav>

        {/* User Profile Button at the Bottom */}
        <div className="mt-auto border-t border-[#3a3a3a] p-3 overflow-hidden">
          <button className="group flex w-full items-center gap-3 rounded-md p-2 transition-all duration-200 hover:bg-white/10 text-left">
            
            {/* Professional CSS-styled Avatar replacing the image */}
            <div className="h-10 w-10 min-w-[40px] rounded-full bg-[#444] border-[1.5px] border-[#666] group-hover:border-[#C8B28C] flex items-center justify-center transition-colors duration-200 shrink-0">
              <User size={20} className="text-gray-300 group-hover:text-white transition-colors duration-200" />
            </div>

            <div
              className={`flex flex-col whitespace-nowrap transition-opacity duration-200 ${
                collapsed ? "opacity-0" : "opacity-100"
              }`}
            >
              <span className="text-[14px] font-bold text-gray-200 group-hover:text-white transition-colors duration-200">
                Executive Boss
              </span>
              <span className="text-[12px] font-medium text-gray-400 group-hover:text-gray-300 transition-colors duration-200">
                {userEmail}
              </span>
            </div>
          </button>
        </div>
        
      </aside>
    </>
  );
}