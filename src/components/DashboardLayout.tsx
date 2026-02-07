"use client";

import { useState } from "react";
import { LeftSidebar } from "./LeftSidebar";
import { MainContent } from "./MainContent";
import { TopHeader } from "./TopHeader";
import { MobileMenu } from "./MobileMenu";
import { cn } from "@/lib/utils";

interface DashboardLayoutProps {
  className?: string;
}

export function DashboardLayout({ className }: DashboardLayoutProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <div className={cn("flex flex-col h-screen w-full bg-[#1a1a1a] overflow-hidden", className)}>
      {/* Top Header */}
      <div className="relative flex-shrink-0">
        <MobileMenu 
          isOpen={isMobileMenuOpen} 
          onToggle={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        />
        <TopHeader />
      </div>

      {/* Main Layout */}
      <div className="flex flex-1 overflow-hidden min-h-0">
        {/* Left Sidebar - Hidden on mobile, visible on lg+ */}
        <LeftSidebar />

        {/* Main Content Area - Full width on mobile, constrained on larger screens */}
        <div className="flex-1 flex flex-col min-w-0 overflow-hidden relative">
          <MainContent 
            isMobileMenuOpen={isMobileMenuOpen}
            onCloseMobileMenu={() => setIsMobileMenuOpen(false)}
          />
        </div>
      </div>
    </div>
  );
}
