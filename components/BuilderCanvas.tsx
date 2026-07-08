"use client"

import { RightSidebar } from "@/components/layout/right-sidebar"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { ScrollArea } from "@/components/ui/scroll-area"
import { GripVertical, Trash } from "lucide-react"
import { use, useEffect, useMemo, useRef, useState } from "react"

import {
  DndContext,
  closestCenter,
  PointerSensor,
  useSensor,
  useSensors,
  DragOverlay,
  DragEndEvent,
  useDroppable,
  DragOverEvent,
} from "@dnd-kit/core"

import {
  SortableContext,
  verticalListSortingStrategy,
  useSortable,
  arrayMove,
} from "@dnd-kit/sortable"

import { restrictToParentElement } from "@dnd-kit/modifiers"

import { CSS } from "@dnd-kit/utilities"
import dynamic from "next/dynamic"
import { Block } from "@/types/block"
import { BlockRenderer } from "@/components/blocks/BlockRenderer"
import { createBlock } from "@/utils/createBlock"
import { mapApiBlocks } from "@/utils/mapApiBlock"
import { redirect, useParams } from "next/navigation"
import { useProject } from "@/hooks/use-projects"
import { useProjectCTX } from "@/components/project/project-provider"
import { Header } from "@/components/layout/header"
import { Badge } from "@/components/ui/badge"
import { Spinner } from "@/components/ui/spinner"
import AppSidebar from "@/components/layout/sidebar"

// const Sidebar = dynamic(() => import("@/components/layout/sidebar"), {
//   ssr: false,
// })

export default function BuilderCanvas() {
  const { id } = useParams<{ id: string }>()
  const { data: project, isLoading } = useProject(id)
  const [targetIndex, setTargetIndex] = useState<number | null>(null)
  const {
    block,
    setBlock,
    selectedId,
    setSelectedId,
    activeBlockType,
    setActiveBlockType,
  } = useProjectCTX()

  if (!id) redirect(`onboarding`)

  // const { activeBlockType, setActiveBlockType } =
  //   useBlockContext()

  const initialized = useRef(false)

  useEffect(() => {
    if (initialized.current) return // ← skip if already loaded
    if (!project?.projectBlock) return
    setBlock(mapApiBlocks(project.projectBlock))
    initialized.current = true // ← mark as done
  }, [project?.projectBlock, setBlock])

  const sensors = [
    useSensor(PointerSensor, { activationConstraint: { distance: 4 } }),
  ]

  const { setNodeRef, isOver } = useDroppable({ id: "canvas-drop" })

  // if (isLoading) return <p>Loading...</p>

  const handleDragOver = (event: DragOverEvent) => {
    const { active, over } = event
    // console.log("isOver: ", isOver)
    // console.log("over: ", over)
    if (!over) {
      // If we're over canvas but no specific item → append to end
      if (isOver) {
        setTargetIndex(block.length)
      }
      return
    }

    // If dragging over main list items → calculate index
    const overId = over.id
    const index = block.findIndex((item) => item.id === overId)
    // console.log("index: ", index)
    // console.log("overId: ", overId)
    if (index !== -1) setTargetIndex(index + 1)
    // If over container itself → append at end
    else if (over.id === "canvas-drop") setTargetIndex(block.length)
    // console.log("over.idover.idover.id: ", over.id)
    // console.log("blocks: ", block)
  }

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event
    const data = active.data.current

    // Dragging in a new block from the sidebar
    if (data?.from === "sidebar") {
      const newBlock = createBlock(data.type)
      setActiveBlockType(null)
      // newBlock.position = targetIndex ?? block.length + 1
      // console.log("targetIndex: ", targetIndex)
      setBlock((prev) => {
        const newArr = [...prev]
        newArr.splice(targetIndex ?? prev.length, 0, {
          ...newBlock,
          id: `${newBlock.id}-${Date.now()}`,
        })
        return newArr
      })
      // setBlock((prev) => [...prev, newBlock])

      return
    }

    // Reordering existing blocks
    if (active.id !== over?.id) {
      setBlock((prev) => {
        const oldIndex = prev.findIndex((i) => i.id === active.id)
        const newIndex = prev.findIndex((i) => i.id === over?.id)

        if (oldIndex === -1 || newIndex === -1) return prev

        return arrayMove(prev, oldIndex, newIndex).map((block, index) => ({
          ...block,
          position: index,
        }))
      })
    }
  }

  const deleteBlock = (id: string) => {
    setBlock((prev) => prev.filter((b) => b.id !== id))
    if (selectedId === id) setSelectedId(null)
  }

  if (isLoading)
    return (
      <div className="flex h-screen items-center justify-center">
        <Badge variant="outline">
          <Spinner data-icon="inline-start" />
          Processing
        </Badge>
      </div>
    )

  return (
    <>
      <div className="flex h-screen flex-col overflow-hidden">
        <Header />
        <DndContext
          sensors={sensors}
          collisionDetection={closestCenter}
          onDragOver={handleDragOver}
          onDragStart={(e) => {
            console.log(e.active)
            if (e.active.data.current?.from === "sidebar") {
              setActiveBlockType(e.active.data.current.type)
            }
            if (e.active.data.current?.from === "main") {
              setActiveBlockType(e.active.data.current.data.type)
            }
          }}
          onDragEnd={handleDragEnd}
        >
          <div className="flex min-h-0 flex-1 overflow-hidden">
            <AppSidebar />

            {/* Center: Canvas */}
            <div className="relative min-h-0 flex-1 overflow-y-auto">
              <section className="bg-[var(--color-section-bg)]">
                <div className="mx-auto p-5">
                  <div
                    ref={setNodeRef}
                    className="min-h-full bg-transparent pb-20"
                    style={{
                      flex: 1,
                      // Show the "where to drop" highlight while dragging from sidebar
                      outline: isOver
                        ? "2px dashed blue"
                        : "2px dashed transparent",
                      background: isOver ? "rgba(59,139,212,0.07)" : undefined,
                      transition: "outline 0.15s, background 0.15s",
                    }}
                  >
                    <SortableContext
                      items={block.map((b) => b.id!)}
                      strategy={verticalListSortingStrategy}
                    >
                      {block.map((b) => (
                        <SortableBlock
                          key={b.id}
                          block={b}
                          deleteBlock={deleteBlock}
                        />
                      ))}
                    </SortableContext>

                    {block.length === 0 && (
                      <p className="text-center text-muted-foreground">
                        Add blocks to start building
                      </p>
                    )}
                  </div>
                </div>
              </section>
            </div>

            {/* Right: Properties panel */}
            {selectedId ? <RightSidebar /> : ""}
          </div>

          <DragOverlay>
            {activeBlockType && (
              <Card className="ghost-card p-4 uppercase">
                {activeBlockType.replace(/_/g, " ")} block
              </Card>
            )}
          </DragOverlay>
        </DndContext>
      </div>
    </>
  )
}

// --- SORTABLE BLOCK ---
function SortableBlock({
  block,
  deleteBlock,
}: {
  block: Block
  deleteBlock: (id: string) => void
}) {
  const { selectedId, setSelectedId } = useProjectCTX()
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({
    id: block.id!,
    data: { from: "main", data: { type: block.block_type } },
  })
  // const style = {
  //   transform: CSS.Transform.toString(transform),
  //   transition,
  // }

  const style = {
    padding: "12px 16px",
    margin: "8px 0",
    // background: "#f3f4f6",
    // border: "1px solid #ddd",
    borderRadius: 4,
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
    cursor: "grab",
  }

  return (
    <Card
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      className={`group relative mb-1 cursor-pointer border-2 bg-transparent py-0 ${
        selectedId === block.id
          ? "border-blue-500"
          : "border-transparent hover:border-gray-600"
      }`}
      onClick={() => setSelectedId(block.id!)}
    >
      {/* Drag handle */}
      {/* <div className="absolute top-2 left-2 z-100 cursor-grab rounded-sm bg-accent p-1">
        <GripVertical size={16} />
      </div> */}

      {/* Block label - shows on hover, stays visible when selected */}
      <div
        className={`absolute top-2 left-2 z-100 rounded-sm px-2 py-1 text-xs font-medium whitespace-nowrap uppercase transition-opacity duration-150 ${
          selectedId === block.id
            ? "bg-blue-500 text-white opacity-100"
            : "bg-accent text-accent-foreground opacity-0 group-hover:opacity-100"
        }`}
      >
        {block.block_type.replace(/_/g, " ")}
      </div>

      {/* Delete button */}
      {/* <div className="absolute top-2 right-2 z-100">
        <Button
          size="icon"
          variant="secondary"
          onClick={(e) => {
            e.stopPropagation()
            deleteBlock(block.id!)
          }}
        >
          <Trash size={16} />
        </Button>
      </div> */}
      <div
        className={`absolute top-2 right-2 z-100 rounded-sm px-2 py-1 text-xs font-medium whitespace-nowrap transition-opacity duration-150 ${
          selectedId === block.id
            ? "text-white opacity-100"
            : "opacity-0 group-hover:opacity-100"
        }`}
      >
        <Button
          size="icon"
          variant="secondary"
          onClick={(e) => {
            e.stopPropagation()
            deleteBlock(block.id!)
          }}
        >
          <Trash size={16} />
        </Button>
      </div>

      <BlockRenderer block={block} />
    </Card>
  )
}
