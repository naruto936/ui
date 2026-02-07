"use client";

import { Plus } from "lucide-react";
import { SidebarContent } from "./SidebarContent";
import { cn } from "@/lib/utils";

interface MainContentProps {
  className?: string;
  isMobileMenuOpen?: boolean;
  onCloseMobileMenu?: () => void;
}

export function MainContent({ className, isMobileMenuOpen = false, onCloseMobileMenu }: MainContentProps) {
  return (
    <main className={cn("flex-1 flex flex-col bg-white overflow-hidden relative", className)}>
      {/* Mobile Sidebar - Slides in from left */}
      <>
        {/* Overlay - Click outside to close */}
        {isMobileMenuOpen && (
          <div
            className="lg:hidden fixed inset-0 bg-black/50 z-40"
            onClick={onCloseMobileMenu}
          />
        )}
        
        {/* Sidebar */}
        <div className={cn(
          "lg:hidden absolute left-0 top-0 h-full w-64 sm:w-72 bg-gray-100 z-50 overflow-y-auto transition-transform duration-300 ease-in-out",
          isMobileMenuOpen ? "translate-x-0" : "-translate-x-full"
        )}>
          <SidebarContent />
        </div>
      </>

      {/* Content Header */}
      <div className="w-full border-b border-gray-200">
        <div className="w-full max-w-7xl mx-auto p-3 sm:p-4 md:p-6">
          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 sm:gap-4">
            <div className="flex-1 min-w-0">
              <h1 className="text-lg sm:text-xl md:text-2xl font-semibold text-gray-800">
                Lorem ipsum <span className="text-gray-400 text-xs sm:text-sm">(12)</span>
                <span className="hidden sm:inline text-xs sm:text-sm ps-2 sm:ps-4 text-gray-500">Lorem ipsum dolar sit amet</span>
              </h1>
              
            </div>
            
            <button className="flex items-center justify-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-1.5 sm:py-2 bg-[#2a2a2a] text-white rounded-lg hover:opacity-90 transition-opacity whitespace-nowrap w-full sm:w-auto">
              <Plus className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              <span className="text-xs sm:text-sm font-medium">Lorem ipsum</span>
            </button>
          </div>
        </div>
      </div>

      {/* Content Display Area */}
      <div className="w-full max-w-7xl mx-auto flex-1 flex flex-col">
        <div className="p-3 sm:p-4 md:p-6 flex-1"> 
          <div className="w-full min-h-[200px] sm:min-h-[250px] md:min-h-[300px] bg-gray-100 rounded-lg border border-gray-200 flex items-center justify-center">

          </div>
        </div>
      </div>
    </main>
  );
}
