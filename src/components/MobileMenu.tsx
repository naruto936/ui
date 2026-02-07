"use client";

import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

interface MobileMenuProps {
  isOpen: boolean;
  onToggle: () => void;
  className?: string;
}

export function MobileMenu({ isOpen, onToggle, className }: MobileMenuProps) {
  return (
    <button
      onClick={onToggle}
      className={cn(
        "lg:hidden absolute top-2 sm:top-3 left-2 sm:left-4 z-50 p-1.5 sm:p-2 bg-white border border-gray-200 rounded-lg shadow-lg text-gray-900 hover:bg-gray-50 transition-colors",
        className
      )}
      aria-label="Toggle menu"
    >
      {isOpen ? (
        <X className="w-4 h-4 sm:w-5 sm:h-5" />
      ) : (
        <Menu className="w-4 h-4 sm:w-5 sm:h-5" />
      )}
    </button>
  );
}
