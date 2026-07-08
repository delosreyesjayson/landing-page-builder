"use client"

import Link from "next/link"
import { Logo } from "./logo"
import { navGroups, type NavItem } from "./nav-config"
import { cn } from "@/lib/utils"
import { usePathname } from "next/navigation"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import {
  BadgeCheckIcon,
  ChevronLeft,
  ChevronRight,
  ChevronRightIcon,
  ChevronsLeft,
  ChevronsRight,
} from "lucide-react"
import {
  Item,
  ItemActions,
  ItemContent,
  ItemMedia,
  ItemTitle,
} from "@/components/ui/item"
import { DraggableSidebarItem } from "./DraggableSidebarItem"

export default function Sidebar() {
  const [collapsed, setCollapsed] = useState(false)

  return (
    <div
      className={cn(
        "flex h-full flex-col overflow-hidden border-r bg-background transition-all duration-300", // + overflow-hidden
        collapsed ? "w-17.5" : "w-70"
      )}
    >
      {/* Top */}
      <div className="flex shrink-0 items-center justify-between p-3">
        {!collapsed && <span className="text-sm font-semibold">Blocks</span>}

        <Button
          variant="ghost"
          size="icon"
          onClick={() => setCollapsed(!collapsed)}
        >
          {collapsed ? (
            <ChevronsRight className="h-4 w-4" />
          ) : (
            <ChevronsLeft className="h-4 w-4" />
          )}
        </Button>
      </div>

      {/* changed: flex flex-1 min-h-0 overflow-y-auto, removed lg:flex */}
      <aside className="flex min-h-0 flex-1 flex-col overflow-y-auto pb-20">
        <div className="flex-1 space-y-4 p-3">
          {navGroups.map((group, i) => (
            <div key={group.label ?? i}>
              {group.label && !collapsed && (
                <p className="mb-1.5 px-3 text-[10px] font-semibold tracking-wider text-sidebar-foreground/40 uppercase">
                  {group.label}
                </p>
              )}
              <div className="cursor-grab space-y-2">
                {group.items.map((item, i) => (
                  <DraggableSidebarItem
                    collapsed={collapsed}
                    key={i}
                    item={item}
                    label={item.label}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      </aside>
    </div>
  )
}
