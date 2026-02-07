"use client";

import { cn } from "@/lib/utils";
import { SidebarContent } from "./SidebarContent";

export function LeftSidebar({ className }: { className?: string }) {
  return (
    <aside
      className={cn(
        "hidden lg:flex flex-col w-64 bg-gray-100 h-full overflow-hidden",
        className
      )}
    >
      <SidebarContent />
    </aside>
  );
}
