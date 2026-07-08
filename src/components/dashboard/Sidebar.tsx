"use client";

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
} from "lucide-react";

interface SidebarProps {
  collapsed: boolean;
  mobileOpen: boolean;
  onClose: () => void;
}

// Expanded menu to fill the sidebar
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
          h-[calc(100vh-8px)] mt-2 bg-[#545454] text-white
          flex flex-col border-y-[6px] border-black border-r border-[#3a3a3a]
          shadow-2xl lg:shadow-none
          transition-all duration-300 ease-in-out
          ${collapsed ? "w-0 border-none overflow-hidden" : "w-[260px]"}
          ${mobileOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}
        `}
      >
        
        {/* Navigation Menu */}
        {/* overflow-x-hidden ensures text doesn't wrap weirdly during collapse animation */}
        <nav className="flex-1 overflow-y-auto overflow-x-hidden py-4 px-3 space-y-1">
          {menu.map((item) => {
            const Icon = item.icon;

            return (
              <button
                key={item.name}
                className="group flex w-full items-center gap-4 rounded-md px-3 py-3 text-[15px] font-medium tracking-wide text-gray-200 transition-all duration-200 hover:bg-white/10 hover:text-white"
              >
                {/* min-w prevents the icon from squishing during width transition */}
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
            <img
              src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
              alt="User Avatar"
              className="h-10 w-10 min-w-[40px] rounded-full object-cover border-[1.5px] border-transparent group-hover:border-[#C8B28C] transition-colors duration-200"
            />
            <div
              className={`flex flex-col whitespace-nowrap transition-opacity duration-200 ${
                collapsed ? "opacity-0" : "opacity-100"
              }`}
            >
              <span className="text-[14px] font-bold text-gray-200 group-hover:text-white transition-colors duration-200">
                Admin User
              </span>
              <span className="text-[12px] font-medium text-gray-400 group-hover:text-gray-300 transition-colors duration-200">
                admin@ozeesalon.com
              </span>
            </div>
          </button>
        </div>
        
      </aside>
    </>
  );
}