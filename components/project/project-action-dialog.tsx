"use client"

import { z } from "zod"
import { toast } from "sonner"
// import { id } from 'date-fns/locale'
// import { toast } from 'sonner'
// import { showSubmittedData } from '@/lib/show-submitted-data'
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"

import { Input } from "@/components/ui/input"
import { X } from "lucide-react"
import { Field, FieldGroup, FieldLabel } from "../ui/field"
import { Label } from "../ui/label"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { useCreateProject, useUpdateProject } from "@/hooks/use-projects"
import { useProjectCTX } from "./project-provider"
import type { Theme } from "@/types"
import { redirect, useRouter } from "next/navigation"
import { DEFAULT_THEME, type Project } from "@/schemas/themeSchema"

type ProjectActionDialogProps = {
  currentRow?: Project
  open: boolean
  onOpenChange: (open: boolean) => void
}

const createProjectSchema = z.object({
  id: z.string().optional(),
  name: z.string().min(1, "Name is required"),
  theme: z
    .object({
      brand: z.object({
        logoDark: z.string(),
        logoLight: z.string(),
      }),
      colors: z.object({
        accent: z.string(),
        bgDark: z.string(),
        primary: z.string(),
        surface: z.string(),
        bg_light: z.string(),
        secondary: z.string(),
        textMuted: z.string(),
        textPrimary: z.string(),
        secondaryAccent: z.string(),
      }),
      typography: z.object({
        bodyFont: z.string(),
        headingFont: z.string(),
      }),
    })
    .optional(),
})

type CreateProjectForm = z.infer<typeof createProjectSchema>

// const theme = {
//   brand: {
//     logoDark: "",
//     logoLight: "",
//   },
//   colors: {
//     accent: "",
//     bgDark: "",
//     primary: "",
//     surface: "",
//     bg_light: "1",
//     secondary: "",
//     textMuted: "",
//     textPrimary: "",
//     secondaryAccent: "",
//   },
//   typography: {
//     bodyFont: "",
//     headingFont: "",
//   },
// }

export function ProjectsActionDialog({
  currentRow,
  open,
  onOpenChange,
}: ProjectActionDialogProps) {
  const isEdit = !!currentRow
  const { setOpen } = useProjectCTX()
  const router = useRouter()

  const createForm = useForm<CreateProjectForm>({
    resolver: zodResolver(createProjectSchema),
    defaultValues:
      isEdit && currentRow
        ? {
            id: "id" in currentRow ? currentRow.id : "",
            name: "name" in currentRow ? currentRow.name : "",
          }
        : {
            name: "",
            ...DEFAULT_THEME,
          },
  })

  const createMutation = useCreateProject()
  const updateMutation = useUpdateProject()

  const onCreateProject = async (values: CreateProjectForm) => {
    const toastId = toast.loading(
      isEdit ? "Updating project name..." : "Creating new project...",
      { position: "top-center" }
    )
    try {
      const result = isEdit
        ? await updateMutation.mutateAsync(
            values as unknown as { id: string; name: string }
          )
        : await createMutation.mutateAsync(
            values as unknown as { name: string; theme: Theme }
          )

      toast.success(
        isEdit
          ? "Project updated successfully"
          : "Project created successfully",
        { id: toastId }
      )
      createForm.reset()
      onOpenChange(false)
      // router.push(`/builder?pid=${result.data.id}`)
    } catch (err) {
      toast.error(
        err instanceof Error ? err.message : "Failed to save project",
        { id: toastId }
      )
    }
  }

  return (
    <Dialog
      open={open}
      onOpenChange={(state) => {
        onOpenChange(state)
      }}
    >
      <DialogContent className="">
        <form onSubmit={createForm.handleSubmit(onCreateProject)}>
          <DialogHeader>
            <DialogTitle>
              {isEdit
                ? "Update the project name here"
                : "Create new project name here"}{" "}
            </DialogTitle>
            <DialogDescription>
              Click save when you&apos;re done.
            </DialogDescription>
          </DialogHeader>

          <div className="py-5">
            <FieldGroup>
              <Field>
                <Label htmlFor="name-1">Name</Label>
                <Input {...createForm.register("name")} autoComplete="off" />
                {createForm.formState.errors.name && (
                  <p className="text-sm text-red-500">
                    {createForm.formState.errors.name.message}
                  </p>
                )}
              </Field>
            </FieldGroup>
          </div>
          <DialogFooter>
            {/* <DialogClose> */}
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
            >
              Cancel
            </Button>
            {/* </DialogClose> */}
            {createMutation.isPending}
            <Button type="submit" disabled={createMutation.isPending}>
              {createMutation.isPending
                ? "Creating..."
                : isEdit
                  ? "Update Project"
                  : "Create Project"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
