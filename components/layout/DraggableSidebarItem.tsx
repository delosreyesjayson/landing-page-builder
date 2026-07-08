"use client"

import { Item, ItemContent, ItemMedia, ItemTitle } from "@/components/ui/item"
import { NavItem } from "./nav-config"

import { useDraggable } from "@dnd-kit/core"
import { Badge } from "../ui/badge"

export function DraggableSidebarItem({
  collapsed,
  item,
  label,
}: {
  collapsed: boolean
  item: NavItem
  label: string
}) {
  const { attributes, listeners, setNodeRef } = useDraggable({
    id: `sidebar-${item.type}`, // make sure your NavItem has `type`
    data: { from: "sidebar" as const, type: item.type, itemId: item.id, label },
  })

  return (
    <Item
      ref={setNodeRef}
      {...listeners}
      {...attributes}
      variant={item.disabled ? "muted" : "outline"}
      size="sm"
      className={`relative ${item.disabled ? "pointer-events-none text-gray-400" : ""}`}
    >
      <ItemContent>
        <div className="flex w-full items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <ItemMedia>
              <item.icon className="size-5" />
            </ItemMedia>
            <ItemContent>
              {collapsed ? "" : <ItemTitle>{item.label}</ItemTitle>}
            </ItemContent>
          </div>

          {/* NEW Badge - right side */}
          {!collapsed && item.new && (
            <Badge className="rounded-sm bg-teal-500 px-1.5 text-[10px]">
              NEW
            </Badge>
          )}
        </div>
      </ItemContent>
    </Item>
  )
}
