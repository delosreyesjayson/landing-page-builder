"use client"

import React, { useCallback, useEffect, useState } from "react"
import useDialogState from "@/hooks/use-dialog-state"
import { Block } from "@/types/block"
import { BlockContentMap } from "@/schemas/BlockSchemas"
import { Project, type Theme } from "@/schemas/themeSchema"
import { injectThemeTokens } from "@/lib/theme/inject-theme"

import { v4 as uuid } from "uuid"

type ProjectsDialogType = "add" | "edit" | "theme-update"
const LOCAL_STORAGE_KEY = "builder-draft"

type ThemesContextType = {
  open: ProjectsDialogType | null
  setOpen: (str: ProjectsDialogType | null) => void
  block: Block[]
  setBlock: React.Dispatch<React.SetStateAction<Block[]>>
  selectedBlock: Block | undefined
  updateBlock: (id: string, content: BlockContentMap) => void
  selectedId: string | null
  setSelectedId: (id: string | null) => void
  currentRow: Theme | Project | null
  setCurrentRow: React.Dispatch<React.SetStateAction<Theme | Project | null>>
  theme: Theme["theme"] | null // ← add
  setTheme: (theme: Theme["theme"]) => void // ← add
  activeBlockType: string | null
  setActiveBlockType: (value: string | null) => void
}

const ProjectContext = React.createContext<ThemesContextType | null>(null)

export function ProjectProvider({
  children,
  initialTheme,
}: {
  children: React.ReactNode
  initialTheme?: Theme["theme"]
}) {
  const [block, setBlock] = useState<Block[]>([])
  const [theme, setTheme] = useState<Theme["theme"] | null>(
    initialTheme ?? null
  )

  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [activeBlockType, setActiveBlockType] = useState<string | null>(null)
  const selectedBlock = block.find((b) => b.id === selectedId)

  const [open, setOpen] = useDialogState<ProjectsDialogType>(null)
  const [currentRow, setCurrentRow] = useState<Theme | Project | null>(null)

  useEffect(() => {
    if (theme) injectThemeTokens(theme)
  }, [theme])

  const updateBlock = useCallback((id: string, content: BlockContentMap) => {
    setBlock(
      (prev) =>
        prev.map((b) => (b.id === id ? { ...b, content } : b)) as Block[]
    )
  }, [])

  return (
    <ProjectContext
      value={{
        open,
        setOpen,
        block,
        setBlock,
        selectedBlock,
        selectedId,
        setSelectedId,
        updateBlock,
        currentRow,
        setCurrentRow,
        theme,
        setTheme,
        activeBlockType,
        setActiveBlockType,
      }}
    >
      {children}
    </ProjectContext>
  )
}

export const useProjectCTX = () => {
  const projectscontext = React.useContext(ProjectContext)

  if (!projectscontext) {
    throw new Error("useProjects has to be used within <ProjectContext>")
  }

  return projectscontext
}
