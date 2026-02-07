"use client";

import { ChevronUp } from "lucide-react";
import { cn } from "@/lib/utils";

interface UserProfileProps {
  className?: string;
}

export function UserProfile({ className }: UserProfileProps) {
  return (
    <div className={cn("flex items-center gap-2 sm:gap-3 p-2 sm:p-3 bg-white rounded-lg cursor-pointer transition-colors shadow-sm hover:bg-gray-50", className)}>
      <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-[#bf81f7] flex items-center justify-center text-white text-xs sm:text-sm font-semibold flex-shrink-0">
        LI
      </div>
      <div className="flex-1 min-w-0">
        <div className="text-xs sm:text-sm font-semibold text-gray-900 truncate">Lorem ipsum</div>
        <div className="text-[10px] sm:text-xs text-gray-500">Pro plan</div>
      </div>
      <ChevronUp className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-gray-400 flex-shrink-0" />
    </div>
  );
}
