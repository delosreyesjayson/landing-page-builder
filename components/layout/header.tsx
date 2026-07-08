"use client"

import { useEffect, useRef, useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Save,
  Eye,
  Rocket,
  LogOut,
  Circle,
  Paintbrush,
  Lock,
  Copy,
  Globe,
  ExternalLink,
  ChevronLeft,
  CloudOff,
  Pencil,
  PencilIcon,
} from "lucide-react"
import { AvatarImage } from "@/components/ui/avatar"
import { Label } from "@/components/ui/label"
import { cn } from "@/lib/utils"
import { useParams, useRouter } from "next/navigation"
import { useSession } from "next-auth/react"
// import { Avatar } from "@base-ui/react"
import { handleSignOut } from "@/lib/auth-actions"
import {
  useDraftProject,
  useProject,
  usePublishProject,
  useUnPublishProject,
} from "@/hooks/use-projects"
import { useProjectCTX } from "../project/project-provider"
import { toast } from "sonner"
import { PageNode } from "@/types"
import { toSnakeCase } from "@/utils"
import { ConfirmDialog } from "../shared/confirm-dialog"
import Link from "next/link"
import { useEditLock } from "@/hooks/useEditLock"
import { Tooltips } from "../shared/Tooltip"
import { EDITPROJECTSCHEMA } from "@/schemas/themeSchema"
import { Avatar } from "radix-ui"

type Status = "DRAFT" | "PUBLISHED" | "UNPUBLISHED"

const STATUS_STYLES: Record<Status, string> = {
  DRAFT: "bg-yellow-100 text-yellow-700",
  PUBLISHED: "bg-green-100 text-green-700",
  UNPUBLISHED: "bg-gray-100 text-gray-700",
}
const STATUS_FILL: Record<Status, string> = {
  DRAFT: "fill-yellow-700",
  PUBLISHED: "fill-green-700",
  UNPUBLISHED: "fill-gray-700",
}

const ROOT_SECTION: Omit<PageNode, "children"> = {
  id: "root",
  block_type: "Section",
  props: { bg: "bg-slate-900" },
  // props: { bg: "bg-slate-900" },
}

export function Header() {
  const { id: pid } = useParams<{ id: string }>()
  const router = useRouter()
  const { state } = useEditLock(pid)
  const [releasing, setReleasing] = useState(false)
  const { data: session, status } = useSession()
  const { data: project } = useProject(status === "authenticated" ? pid : "")
  const { block, setSelectedId, setOpen, setCurrentRow, setTheme } =
    useProjectCTX()
  const { release } = useEditLock(pid)
  const draftMutation = useDraftProject()

  const { onPublish, isPublishing } = usePublishProject()
  const { mutateAsync: unpublish, isUnpublishing } = useUnPublishProject()

  const [confirmOpen, setConfirmOpen] = useState(false)
  const [unpublishConfirmOpen, setUnpublishConfirmOpen] = useState(false)

  // ✅ Track last saved state to detect changes
  const lastSavedBlocks = useRef<PageNode[] | null>(null)
  const initialLoadDone = useRef(false)

  const projectName = project?.name ?? ""

  // ✅ AUTO-SAVE: ONLY RUN WHEN THERE ARE CHANGES
  useEffect(() => {
    if (
      !project ||
      isPublishing ||
      isUnpublishing ||
      draftMutation.isPending ||
      !block ||
      block.length === 0
    )
      return

    // On first load: save state, mark initial load done, DO NOT auto-save
    if (!initialLoadDone.current) {
      lastSavedBlocks.current = JSON.parse(JSON.stringify(block))
      initialLoadDone.current = true
      return
    }

    // Check if blocks have changed since last save
    const hasChanges = () => {
      if (!lastSavedBlocks.current) return true
      return JSON.stringify(block) !== JSON.stringify(lastSavedBlocks.current)
    }

    const autoSaveTimer = setInterval(() => {
      if (!hasChanges()) return // skip if no changes

      draftMutation
        .mutateAsync({
          project_id: pid,
          status: "DRAFT",
          block: block,
        })
        .then(() => {
          lastSavedBlocks.current = JSON.parse(JSON.stringify(block)) // save current state
          toast.success("Auto-saved", { duration: 1500, id: "autosave" })
        })
        .catch((err) => {
          toast.error(err instanceof Error ? err.message : "Auto-save failed", {
            id: "autosave",
          })
        })
    }, 10000) // check every 10s, but only save if changed

    return () => clearInterval(autoSaveTimer)
  }, [project, isPublishing, isUnpublishing, draftMutation, pid, block])

  const onSubmitPublish = async () => {
    try {
      const value = {
        project_id: pid,
        id: toSnakeCase(project.name),
        title: project.name,
        slug: toSnakeCase(project.name),
        lastPublished: new Date(),
        theme: project.theme,
        sheetId: null,
        tree: {
          ...ROOT_SECTION,
          children: block,
        },
      }
      await onPublish.mutateAsync(value)

      setSelectedId("")
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed to publish")
    }
  }

  const onSubmitUnpublish = async () => {
    try {
      await unpublish({
        project_id: pid,
      })
      toast.success("Project unpublished. Your data and images are preserved.")
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed to unpublish")
    }
  }

  useEffect(() => {
    if (project?.theme) {
      setTheme(project.theme)
    }
  }, [project, setTheme])

  useEffect(() => {
    if (!project) return
    setCurrentRow(project)
  }, [project, setCurrentRow])

  async function onSaveDraft() {
    const toastId = toast.loading("Saving as draft...", {
      position: "top-center",
    })
    try {
      if (!block || block.length === 0) {
        toast.error("Blocks not empty to save as draft", { id: toastId })
        return
      }

      await draftMutation.mutateAsync({
        project_id: pid,
        status: "DRAFT",
        block: block,
      })
      setSelectedId("")
      toast.success("Your project saved as draft", { id: toastId })
      // setApproveOpen(false);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed to save", {
        id: toastId,
      })
    }
  }

  const OnPreview = () => {
    const url = `/preview?pid=${pid}`
    window.open(url, "_blank", "noopener,noreferrer")
  }

  const isBusy = isPublishing || isUnpublishing

  return (
    <div className="flex w-full shrink-0 items-center justify-between border-b bg-white px-3 py-2">
      {/* LEFT: Project name + status */}
      <div className="flex items-center gap-0">
        {/* Note: w-70 and h-13 are custom Tailwind tokens — verify in tailwind.config */}
        <div className="relative w-70 pr-5">
          {/* Input container with icon positioning */}
          <div className="relative">
            <Input
              disabled
              id="projectname"
              value={projectName}
              className="peer h-13 w-full rounded-md border border-gray-300 bg-white px-3 pt-6 pr-9 pb-2 text-sm"
            />
            {/* Edit Pencil Icon */}
            <button
              type="button"
              className="absolute top-1/2 right-5 -translate-y-1/2 cursor-pointer text-gray-500 hover:text-gray-700"
              onClick={() => {
                setCurrentRow(EDITPROJECTSCHEMA.parse(project))
                setOpen("edit")
                // Add your edit logic here — e.g. enable input, open modal, etc.
                console.log("Edit clicked")
              }}
            >
              <PencilIcon size={16} />
            </button>
          </div>

          <Label
            htmlFor="projectname"
            className="absolute top-2 left-3 text-xs text-gray-500 transition-all peer-focus:text-gray-500"
          >
            Project name
          </Label>
        </div>
        {/* <div className="relative w-70 pr-5">
          <Input
            disabled
            id="projectname"
            value={projectName}
            className="peer h-13 w-full rounded-md border border-gray-300 bg-white px-3 pt-6 pb-2 text-sm"
          />
          <Label
            htmlFor="projectname"
            className="absolute top-2 left-3 text-xs text-gray-500 transition-all peer-focus:text-gray-500"
          >
            Project name
          </Label>
        </div> */}

        <div className="flex items-end gap-3">
          {project?.status && (
            <div className="flex flex-col">
              <div className="text-[10px] text-gray-500">Status</div>
              <Badge
                className={cn(
                  "h-7 rounded-sm",
                  STATUS_STYLES[project?.status as Status]
                )}
              >
                <Circle
                  data-icon="inline-start"
                  className={STATUS_FILL[project?.status as Status]}
                />
                {project?.status}
              </Badge>
            </div>
          )}

          {project?.deployment_url && (
            <>
              <div className="h-8 w-px bg-border" />
              <div className="flex min-w-0 flex-col gap-0.5">
                <span className="text-[10px] text-gray-500">
                  Deployment URL
                </span>
                <div className="flex h-7 max-w-xs items-center gap-1.5 rounded-md border border-border bg-muted px-2">
                  <Globe className="h-3 w-3 shrink-0 text-muted-foreground" />
                  <Link
                    href={project?.deploymentUrl ?? ""}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="truncate font-mono text-xs text-blue-600 hover:underline"
                  >
                    {project.deployment_url}
                  </Link>
                  <button
                    onClick={() => {
                      navigator.clipboard.writeText(project.deployment_url!)
                      toast.success("URL copied!")
                    }}
                    className="shrink-0 text-muted-foreground hover:text-foreground"
                  >
                    <Copy className="h-3.5 w-3.5" />
                  </button>
                  <Link
                    href={project.deployment_url ?? ""}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="shrink-0 text-muted-foreground hover:text-foreground"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </>
          )}
          {project.projectLock &&
            project.projectLock.user.googleId !== session?.user?.id && (
              <Badge className="flex h-7 items-center gap-2 rounded-sm bg-red-50 px-3 py-1.5 text-red-700">
                <Lock className="h-4 w-4" />
                <span>
                  Locked by: <strong>{project.projectLock.user.name}</strong>
                </span>
              </Badge>
            )}
          {project?.status === "DRAFT" && project?.deployment_url ? (
            <>
              <Tooltips title="Save a draft first to preview">
                <Button
                  size="sm"
                  variant="outline"
                  className="border-blue-300 text-blue-600 hover:bg-blue-50 hover:text-blue-700"
                  // className="bg-blue-600 hover:bg-blue-700"
                  onClick={() => {
                    if (!block || block.length === 0) {
                      toast.error("Add content first before saving")
                      return
                    }
                    setConfirmOpen(true)
                  }}
                  disabled={isBusy || !project.status}
                >
                  <Rocket className="h-4 w-4" />
                  {isPublishing ? "Publishing..." : "Re-publish"}
                </Button>
              </Tooltips>
              <ConfirmDialog
                open={confirmOpen}
                onOpenChange={setConfirmOpen}
                title="Ready to re-publish?"
                description="This will make your project live for everyone. You can unpublish it at any time."
                confirmLabel="Yes, re-publish"
                onConfirm={onSubmitPublish}
              />
            </>
          ) : (
            ""
          )}
        </div>
      </div>

      {/* RIGHT: Actions + user menu */}
      <div className="flex items-center gap-2">
        <Button
          // variant="outline"
          className="bg-teal-600 hover:bg-teal-700"
          size="sm"
          onClick={async () => {
            setReleasing(true)
            await release()
            router.push("/onboarding")
          }}
          disabled={isPublishing || releasing}
        >
          <ChevronLeft className="h-4 w-4" />
          Onboarding
        </Button>
        <Button
          variant="outline"
          size="sm"
          onClick={() => setOpen("theme-update")}
          disabled={isPublishing}
        >
          <Paintbrush className="h-4 w-4" />
          Theme Settings
        </Button>

        <Button
          variant="outline"
          size="sm"
          onClick={onSaveDraft}
          disabled={isPublishing || draftMutation.isPending}
        >
          <Save className="h-4 w-4" />
          Save Draft
        </Button>
        {/* <div
          title={!project?.status ? "Save a draft first to preview" : undefined}
        > */}
        <Tooltips title="Save a draft first to preview">
          <Button
            variant="outline"
            size="sm"
            onClick={() => OnPreview()}
            disabled={isPublishing || !project?.status}
          >
            <Eye className="h-4 w-4" />
            Preview
          </Button>
        </Tooltips>
        {/* </div> */}

        {project?.deployment_url ? (
          <>
            <Button
              size="sm"
              variant="outline"
              className="border-red-300 text-red-600 hover:bg-red-50 hover:text-red-700"
              onClick={() => setUnpublishConfirmOpen(true)}
              disabled={isBusy}
            >
              <CloudOff className="h-4 w-4" />
              {isUnpublishing ? "Unpublishing..." : "Unpublish"}
            </Button>
            <ConfirmDialog
              open={unpublishConfirmOpen}
              onOpenChange={setUnpublishConfirmOpen}
              title="Unpublish this project?"
              description="This will take your site offline and remove the public deployment. Your content, leads, and images will be kept intact — you can republish at any time."
              confirmLabel="Yes, unpublish"
              onConfirm={onSubmitUnpublish}
            />
          </>
        ) : (
          <>
            <Tooltips title="Save a draft first to preview">
              <Button
                size="sm"
                variant="outline"
                className="border-blue-300 text-blue-600 hover:bg-blue-50 hover:text-blue-700"
                // className="bg-blue-600 hover:bg-blue-700"
                onClick={() => {
                  if (!block || block.length === 0) {
                    toast.error("Blocks not empty to save as draft")
                    return
                  }
                  setConfirmOpen(true)
                }}
                disabled={isBusy || !project.status}
              >
                <Rocket className="h-4 w-4" />
                {isPublishing ? "Publishing..." : "Publish"}
              </Button>
            </Tooltips>
            <ConfirmDialog
              open={confirmOpen}
              onOpenChange={setConfirmOpen}
              title="Ready to publish?"
              description="This will make your project live for everyone. You can unpublish it at any time."
              confirmLabel="Yes, publish"
              onConfirm={onSubmitPublish}
            />
          </>
        )}

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <div className="flex flex-1 items-center gap-2">
              <Button variant="ghost" size="default">
                <Avatar.Root>
                  <AvatarImage
                    className="h-7 w-7"
                    src="https://images.unsplash.com/photo-1543610892-0b1f7e6d8ac1?w=128&h=128&dpr=2&q=80"
                    width="48"
                    height="48"
                    alt={session?.user?.name || "User"}
                  />
                </Avatar.Root>
                <span className="hidden text-sm sm:inline">
                  {session?.user?.name}
                </span>
              </Button>
            </div>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-auto">
            <div className="px-2 py-1.5">
              <p className="text-sm font-medium">{session?.user?.email}</p>
              <p className="text-xs text-muted-foreground">Administrator</p>
            </div>
            <DropdownMenuSeparator />
            <DropdownMenuItem
              onClick={async () =>
                await handleSignOut({ redirectTo: "/login" })
              }
            >
              <LogOut className="mr-2 h-4 w-4" />
              Sign out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </div>
  )
}
