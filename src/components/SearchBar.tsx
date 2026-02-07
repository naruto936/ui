"use client";

import { Search, Command } from "lucide-react";
import { cn } from "@/lib/utils";

interface SearchBarProps {
  className?: string;
}

export function SearchBar({ className }: SearchBarProps) {
  return (
    <div className={cn("relative w-full ms-2", className)}>
      <Search className="absolute left-2 sm:left-3 top-1/2 transform -translate-y-1/2 w-3.5 h-3.5 sm:w-4 sm:h-4 text-white" />
      <input
        type="text"
        placeholder="Search"
        className="w-full pl-8 sm:pl-10 pr-16 sm:pr-20 py-1.5 sm:py-2 bg-[#2a2a2a] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#bf81f7] text-xs sm:text-sm placeholder:text-gray-400"
      />
      <div className="absolute right-2 sm:right-3 top-1/2 transform -translate-y-1/2 flex items-center gap-0.5 sm:gap-1">
        <kbd className="hidden sm:inline-block p-1 bg-[#3a3a3a] rounded-lg text-white text-xs font-medium"><Command className="w-3 h-3" /></kbd>
        <kbd className="px-1 sm:px-1.5 py-0.5 bg-[#3a3a3a] rounded-lg text-white text-xs font-medium">K</kbd>
      </div>
    </div>
  );
}
