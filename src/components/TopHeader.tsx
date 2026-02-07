"use client";

import { Bell } from "lucide-react";
import { SearchBar } from "./SearchBar";
import { cn } from "@/lib/utils";

interface TopHeaderProps {
  className?: string;
}

export function TopHeader({ className }: TopHeaderProps) {
  return (
    <header className={cn("w-full bg-[#1a1a1a] px-2 sm:px-4 py-2 sm:py-3", className)}>
      <div className="flex items-center justify-between relative">
        {/* First Div - Beta Badge (Left) - Hidden on mobile */}
        <div className="hidden sm:flex flex-shrink-0 ms-20">
          <span className="text-xs bg-[#2a2a2a] text-white py-1.5 px-3 rounded-xl">
            beta
          </span>
        </div>

        {/* Search Bar - Center, responsive width */}
        <div className="absolute left-1/2 transform -translate-x-1/2 w-full max-w-[230px] sm:max-w-md md:max-w-xl lg:max-w-2xl px-2 sm:px-4">
          <SearchBar/>
        </div>

        {/* Third Div - Right Side Actions */}
        <div className="flex items-center gap-1 sm:gap-2 md:gap-3 flex-shrink-0">
          {/* Account Plans Button - Hidden on mobile, visible on md+ */}
          <button className="hidden md:block px-2 md:px-3 py-1.5 bg-[#bf81f7] text-black text-xs md:text-sm font-medium rounded-lg hover:opacity-90 transition-opacity whitespace-nowrap">
            Account plans
          </button>

          {/* Bell Icon */}
          <button className="p-1.5 sm:p-2 text-white hover:opacity-80 transition-opacity flex-shrink-0">
            <Bell className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>

          {/* Support - Hidden on mobile, visible on lg+ */}
          <button className="hidden lg:block text-xs md:text-sm text-white hover:opacity-80 transition-opacity whitespace-nowrap">
            Support
          </button>

          {/* KC Avatar */}
          <div className="w-7 h-7 sm:w-8 sm:h-8 ms-2 rounded-full bg-gray-300 flex items-center justify-center text-gray-700 text-xs font-medium flex-shrink-0">
            KC
          </div>
        </div>
      </div>
    </header>
  );
}
