"use client"

import { X } from "lucide-react"
import { Button } from "@/components/ui/button"

import { FormRenderer } from "../forms/FormRenderer"
import { useProjectCTX } from "../project/project-provider"

export function RightSidebar() {
  const { selectedBlock, setSelectedId } = useProjectCTX()

  if (!selectedBlock) {
    return (
      <div className="flex h-full w-80 shrink-0 flex-col border-l border-gray-200 bg-white">
        {" "}
        {/* h-screen → h-full */}
        <div className="flex flex-1 items-center justify-center p-4 text-gray-500">
          Select a block to edit its settings
        </div>
      </div>
    )
  }

  const deselectBlock = () => {
    setSelectedId(null)
  }

  return (
    <div className="flex h-full w-80 shrink-0 flex-col border-l border-gray-200 bg-white">
      {/* Fixed header */}
      <div className="flex shrink-0 items-center justify-between border-b border-gray-200 p-4">
        <h2 className="text-sm font-semibold text-gray-900">Block Settings</h2>
        <Button
          variant="ghost"
          className="h-8 w-8 p-0"
          onClick={() => deselectBlock()}
        >
          <X className="h-4 w-4 text-gray-500" />
        </Button>
      </div>

      {/* Scrollable form area */}
      <div className="min-h-0 flex-1 overflow-y-auto pb-20">
        <FormRenderer selectedBlock={selectedBlock} />
      </div>
    </div>
  )
}
