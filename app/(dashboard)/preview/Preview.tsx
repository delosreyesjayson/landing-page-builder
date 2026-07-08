"use client"

import { PageRenderer } from "@/components/DynamicRenderer"
import { useProjectCTX } from "@/components/project/project-provider"
import { Badge } from "@/components/ui/badge"
import { Spinner } from "@/components/ui/spinner"
import { useProject } from "@/hooks/use-projects"
import { mapPageData } from "@/utils/MapPageData"
// import { useProject } from "@/context/use-project"
import { useSearchParams } from "next/navigation"
import { useEffect } from "react"

export default function Preview() {
  const searchParams = useSearchParams()
  const pid = searchParams.get("pid") ?? ""
  const { setTheme } = useProjectCTX()
  const { data: project, isLoading } = useProject(pid)

  useEffect(() => {
    if (project?.theme) {
      setTheme(project.theme)
    }
  }, [project, setTheme])

  if (isLoading)
    return (
      <div className="flex h-screen w-full items-center justify-center">
        <Badge variant="outline">
          <Spinner data-icon="inline-start" />
          Processing
        </Badge>
      </div>
    )

  const meta = {
    id: pid,
    title: project?.name,
    slug: project?.id,
    description: project?.name ?? undefined,
  }

  const pageMap = mapPageData(pid, meta, {}, "", project?.projectBlock)

  //   return (
  //     <>
  //       <p>{pid}</p>
  //     </>
  //   )
  return <PageRenderer page={pageMap[pid]} />
}
