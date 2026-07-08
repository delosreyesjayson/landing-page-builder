"use client"

import { Tooltip, TooltipContent, TooltipTrigger } from "../ui/tooltip"

export function Tooltips({
  title,
  children,
}: {
  title: string
  children: React.ReactNode
}) {
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <div>{children}</div>
      </TooltipTrigger>
      <TooltipContent>{title}</TooltipContent>
    </Tooltip>
  )
}
