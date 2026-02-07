"use client";

import { ReactNode, useState } from "react";
import { ChevronDown, ChevronUp, LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface NavigationItemProps {
  icon?: LucideIcon;
  label: string;
  badge?: number;
  badgeColor?: "primary" | "default";
  children?: ReactNode;
  isExpanded?: boolean;
  onToggle?: () => void;
  className?: string;
  showChevron?: boolean;
}

export function NavigationItem({
  icon: Icon,
  label,
  badge,
  badgeColor = "default",
  children,
  isExpanded = false,
  onToggle,
  className,
  showChevron: forceShowChevron,
}: NavigationItemProps) {
  const hasChildren = !!children;
  const showChevron = forceShowChevron !== undefined ? forceShowChevron : hasChildren;

  return (
    <div className={cn("w-full", className)}>
      <div
        className={cn(
          "flex items-center justify-between p-2 sm:p-3 bg-white rounded-lg transition-colors shadow-sm",
          onToggle && "cursor-pointer hover:bg-gray-50",
          isExpanded && "bg-gray-100",
          !isExpanded && onToggle && "hover:bg-gray-50",
          className
        )}
        onClick={onToggle}
      >
        <div className="flex items-center gap-2 sm:gap-3 flex-1 min-w-0">
          {Icon && <Icon className="w-4 h-4 sm:w-5 sm:h-5 flex-shrink-0 text-gray-900" />}
          <span className="text-xs sm:text-sm font-medium text-gray-900 truncate">{label}</span>
        </div>
        <div className="flex items-center gap-1.5 sm:gap-2 flex-shrink-0">
          {badge !== undefined && (
            <span
              className={cn(
                "px-1.5 sm:px-2 py-0.5 rounded-full text-[10px] sm:text-xs font-medium",
                badgeColor === "primary"
                  ? "bg-[#bf81f7] text-white"
                  : "bg-gray-200 text-gray-600"
              )}
            >
              {badge}
            </span>
          )}
          {showChevron && (
            <div>
              {isExpanded ? (
                <ChevronUp className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-gray-900" />
              ) : (
                <ChevronDown className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-gray-900" />
              )}
            </div>
          )}
        </div>
      </div>
      {hasChildren && isExpanded && (
        <div className="ml-5 sm:ml-7 mt-1.5 sm:mt-2 space-y-1.5 sm:space-y-2">
          {children}
        </div>
      )}
    </div>
  );
}
