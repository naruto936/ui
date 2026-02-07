"use client";

import { useState } from "react";
import {
  Home,
  MessageSquare,
  Zap,
  Users,
  Send,
  Plug,
  Settings,
} from "lucide-react";
import { UserProfile } from "./UserProfile";
import { NavigationItem } from "./NavigationItem";

export function SidebarContent() {
  const [expandedItems, setExpandedItems] = useState<Set<string>>(new Set(["chats"]));

  const toggleItem = (item: string) => {
    setExpandedItems((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(item)) {
        newSet.delete(item);
      } else {
        newSet.add(item);
      }
      return newSet;
    });
  };

  return (
    <div className="flex flex-col h-full p-3 sm:p-4">
      {/* Top Section */}
      <div className="flex-1 space-y-2 sm:space-y-3 overflow-y-auto">
        <UserProfile />

        <nav className="space-y-1.5 sm:space-y-2">
          <NavigationItem icon={Home} label="Home" />
          
          <NavigationItem
            icon={MessageSquare}
            label="Chats"
            badge={32}
            badgeColor="primary"
            isExpanded={expandedItems.has("chats")}
            onToggle={() => toggleItem("chats")}
            showChevron={true}
          />

          {/* Central with dropdown sub-items */}
          <NavigationItem
            label="Central"
            badge={32}
            badgeColor="primary"
            isExpanded={expandedItems.has("central")}
            onToggle={() => toggleItem("central")}
            showChevron={true}
          >
            <NavigationItem
              label="Unassigned"
              badge={20}
              badgeColor="default"
            />
            <NavigationItem
              label="Assigned to me"
              badge={12}
              badgeColor="default"
            />
            <NavigationItem
              label="Unread"
              badge={32}
              badgeColor="default"
            />
            <NavigationItem
              label="Trash"
            />
          </NavigationItem>
          
          <NavigationItem
            label="Test inbox"
            badge={0}
            badgeColor="primary"
            isExpanded={expandedItems.has("test-inbox")}
            onToggle={() => toggleItem("test-inbox")}
            showChevron={true}
          />

          <div className="pl-2 sm:pl-3">
            <button className="flex items-center gap-1 text-xs sm:text-sm text-gray-500 hover:text-[#bf81f7] transition-colors">
              <span>+</span>
              <span>Add new inbox</span>
            </button>
          </div>

          <NavigationItem
            icon={Zap}
            label="Automation"
            isExpanded={expandedItems.has("automation")}
            onToggle={() => toggleItem("automation")}
          />

          <NavigationItem
            icon={Users}
            label="Contacts"
            isExpanded={expandedItems.has("contacts")}
            onToggle={() => toggleItem("contacts")}
            showChevron={true}
          />

          <NavigationItem
            icon={Send}
            label="Campaigns"
            isExpanded={expandedItems.has("campaigns")}
            onToggle={() => toggleItem("campaigns")}
            showChevron={true}
          />
        </nav>
      </div>

      {/* Bottom Section - Fixed at bottom */}
      <div className="mt-auto space-y-2">
        <NavigationItem icon={Plug} label="Integrations" />
        <NavigationItem icon={Settings} label="Settings" />
      </div>
    </div>
  );
}
