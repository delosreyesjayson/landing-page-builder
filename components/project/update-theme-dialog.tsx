"use client"

import { z } from "zod"
import { Path, useForm, useWatch } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Theme, UPDATETHEMESCHEMA } from "@/schemas/themeSchema"
import { useUpdateTheme } from "@/hooks/use-projects"
import { useParams, useSearchParams } from "next/navigation"
import { ThemeProps } from "@/types"
import { toast } from "sonner"
import Image from "next/image"
import { useState } from "react"
import { Switch } from "../ui/switch"
import { Moon, Sun } from "lucide-react"
// import { UPDATETHEMESCHEMA } from "@/schemas/theme-schema"

// ── Constants ────────────────────────────────────────────────────────────────

const GOOGLE_FONTS = ["Inter", "Plus Jakarta Sans", "Geist"] as const

// ── Types ────────────────────────────────────────────────────────────────────

type UpdateThemeForm = z.infer<typeof UPDATETHEMESCHEMA>

type UpdateThemeDialogProps = {
  currentRow?: Theme
  open: boolean
  onOpenChange: (open: boolean) => void
}

// ── Sub-components ───────────────────────────────────────────────────────────

function SectionHeading({ children }: { children: React.ReactNode }) {
  return <h4 className="text-sm font-semibold text-foreground">{children}</h4>
}

function FieldRow({
  label,
  description,
  error,
  children,
}: {
  label: string
  description?: string
  error?: string
  children: React.ReactNode
}) {
  return (
    <div className="flex items-center justify-between gap-4">
      <div className="min-w-0 flex-1">
        <Label className="text-sm">{label}</Label>
        {description && (
          <p className="text-xs text-muted-foreground">{description}</p>
        )}
        {error && <p className="text-xs text-red-500">{error}</p>}
      </div>
      <div className="w-48 shrink-0">{children}</div>
    </div>
  )
}

function ColorInput({
  value,
  onChange,
  textProps,
  onTextChange,
  placeholder,
}: {
  value: string
  onChange: (val: string) => void
  onTextChange?: (val: string) => void
  textProps: React.InputHTMLAttributes<HTMLInputElement>
  placeholder?: string
}) {
  const isTransparent = value === "transparent"

  return (
    <div className="flex items-center gap-2">
      {/* Color swatch / transparent toggle */}
      <div className="relative h-9 w-10 shrink-0">
        {isTransparent ? (
          // Checkerboard pattern = transparent indicator
          <button
            type="button"
            onClick={() => onChange("#ffffff")}
            className="h-full w-full rounded border"
            style={{
              backgroundImage: `
                linear-gradient(45deg, #ccc 25%, transparent 25%),
                linear-gradient(-45deg, #ccc 25%, transparent 25%),
                linear-gradient(45deg, transparent 75%, #ccc 75%),
                linear-gradient(-45deg, transparent 75%, #ccc 75%)
              `,
              backgroundSize: "8px 8px",
              backgroundPosition: "0 0, 0 4px, 4px -4px, -4px 0px",
            }}
          />
        ) : (
          <input
            type="color"
            className="h-full w-full cursor-pointer rounded border p-1"
            value={value ?? "#000000"}
            onChange={(e) => onChange(e.target.value)}
          />
        )}
      </div>

      {/* Text input */}
      <Input
        {...textProps}
        placeholder={placeholder ?? "#000000"}
        className="flex-1"
        onChange={(e) => {
          const val = e.target.value.trim()
          onChange(val)
        }}
      />

      {/* Transparent toggle button */}
      <button
        type="button"
        onClick={() => onChange(isTransparent ? "#ffffff" : "transparent")}
        className={`shrink-0 rounded border px-2 py-1 text-xs transition-colors ${
          isTransparent
            ? "border-primary bg-primary text-primary-foreground"
            : "border-input bg-background text-muted-foreground hover:bg-accent"
        }`}
      >
        None
      </button>
    </div>
  )
}

// ── Dialog ───────────────────────────────────────────────────────────────────

export function UpdateThemeDialog({
  currentRow,
  open,
  onOpenChange,
}: UpdateThemeDialogProps) {
  const [uploading, setUploading] = useState(false)
  const updateMutation = useUpdateTheme()
  // const searchParams = useSearchParams()
  // const pid = searchParams.get("pid") ?? ""
  const { id: pid } = useParams<{ id: string }>()
  const isEdit = !!currentRow
  const form = useForm<UpdateThemeForm>({
    resolver: zodResolver(UPDATETHEMESCHEMA),
    defaultValues: isEdit
      ? {
          ...currentRow,
          isEdit,
        }
      : {
          theme: {
            mode: "light",
            brand: {
              logoDark:
                "https://syd1.digitaloceanspaces.com/builder-storage-api/images/1781249290695-69363662a109de3bcc44dbf9_planproof-bd.svg",
              logoLight:
                "https://syd1.digitaloceanspaces.com/builder-storage-api/images/1781249290695-69363662a109de3bcc44dbf9_planproof-bd.svg",
            },
            colors: {
              accent: "",
              bgDark: "",
              primary: "",
              surface: "",
              bg_light: "",
              secondary: "",
              textMuted: "",
              textPrimary: "",
              secondaryAccent: "",
            },
            typography: { bodyFont: "", headingFont: "" },
          },
        },
  })

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors, isSubmitting },
  } = form

  const watchMode = useWatch({ control: form.control, name: "theme.mode" })

  const watchColors = useWatch({ control: form.control, name: "theme.colors" })
  const watchTypography = useWatch({
    control: form.control,
    name: "theme.typography",
  })
  const logoLight = useWatch({
    control: form.control,
    name: "theme.brand.logoLight",
  })
  const logoDark = useWatch({
    control: form.control,
    name: "theme.brand.logoDark",
  })

  const handleFormSubmit = async (values: UpdateThemeForm) => {
    try {
      const project = await updateMutation.mutateAsync({
        project_id: pid,
        ...values,
      } as unknown as { project_id: string; theme: ThemeProps })
      toast.success("Theme updated successfully")
      onOpenChange(true)
    } catch (err) {
      toast.error(
        err instanceof Error ? err.message : "Failed to create project"
      )
    }
  }

  const handleChange = (fieldName: Path<UpdateThemeForm>, value: string) => {
    form.setValue(fieldName, value ?? "", {
      shouldDirty: true,
    })
  }

  const onFileUpload = async (
    field: Path<UpdateThemeForm>,
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0]
    if (!file) return
    setUploading(true)
    try {
      const form = new FormData()
      form.append("file", file)
      form.append("folder", "images")
      const res = await fetch("/api/upload", { method: "POST", body: form })
      const { url } = await res.json()
      handleChange(field, url)
    } catch {
      console.error("Upload failed")
    } finally {
      setUploading(false)
      e.target.value = ""
    }
  }

  // ── Color rows config ──────────────────────────────────────────────────────

  const colorRows: {
    label: string
    description: string
    key: keyof typeof watchColors
    path: `theme.colors.${keyof typeof watchColors}`
  }[] = [
    {
      label: "Primary",
      description: "Main brand color. Used for primary CTAs.",
      key: "primary",
      path: "theme.colors.primary",
    },
    {
      label: "Secondary",
      description: "Optional second brand color for variety.",
      key: "secondary",
      path: "theme.colors.secondary",
    },
    {
      label: "Accent",
      description: "Highlight color for links and small details.",
      key: "accent",
      path: "theme.colors.accent",
    },
    {
      label: "Secondary Accent",
      description: "Optional second accent.",
      key: "secondaryAccent",
      path: "theme.colors.secondaryAccent",
    },
    {
      label: "Background Light",
      description: "Default page background.",
      key: "bg_light",
      path: "theme.colors.bg_light",
    },
    {
      label: "Background Dark",
      description:
        "Used by blocks designed with a dark section (e.g. dark CTA or footer).",
      key: "bgDark",
      path: "theme.colors.bgDark",
    },
    {
      label: "Surface",
      description:
        "Card and form backgrounds, slightly off from the light background.",
      key: "surface",
      path: "theme.colors.surface",
    },
    {
      label: "Text Primary",
      description: "Main body text color.",
      key: "textPrimary",
      path: "theme.colors.textPrimary",
    },
    {
      label: "Text Muted",
      description: "Less important text — captions, metadata.",
      key: "textMuted",
      path: "theme.colors.textMuted",
    },
  ]

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-5xl">
        <form onSubmit={handleSubmit(handleFormSubmit)}>
          <DialogHeader>
            <DialogTitle>Update Theme</DialogTitle>
            <DialogDescription>
              Customize your project&apos;s colors, typography, and brand
              assets.
            </DialogDescription>
          </DialogHeader>

          <div className="grid grid-cols-2 space-y-8 py-5">
            {/* ── Appearance ── */}
            <div className="space-y-4">
              {/* <SectionHeading>Appearance</SectionHeading> */}
              <FieldRow
                label="Default Mode"
                description="Sets whether the site loads in light or dark mode by default."
              >
                <div className="flex items-center gap-3">
                  <Sun
                    className={`h-4 w-4 ${
                      watchMode === "dark"
                        ? "text-muted-foreground"
                        : "text-foreground"
                    }`}
                  />
                  <Switch
                    checked={watchMode === "dark"}
                    onCheckedChange={(checked) =>
                      setValue("theme.mode", checked ? "dark" : "light", {
                        shouldDirty: true,
                      })
                    }
                  />
                  <Moon
                    className={`h-4 w-4 ${
                      watchMode === "dark"
                        ? "text-foreground"
                        : "text-muted-foreground"
                    }`}
                  />
                </div>
              </FieldRow>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-10">
            <div className="space-y-8 py-5">
              {/* ── Colors ── */}
              <div className="space-y-4">
                <SectionHeading>Colors</SectionHeading>
                <div className="space-y-4">
                  {colorRows.map(({ label, description, key, path }) => (
                    <FieldRow
                      key={key}
                      label={label}
                      description={description}
                      error={errors.theme?.colors?.[key]?.message}
                    >
                      <ColorInput
                        value={watchColors?.[key] ?? "#000000"}
                        onChange={(val) =>
                          setValue(path, val, { shouldDirty: true })
                        }
                        textProps={{
                          ...register(path),
                          onChange: (e) =>
                            setValue(path, e.target.value, {
                              shouldDirty: true,
                            }),
                        }}
                        placeholder="#000000"
                      />
                    </FieldRow>
                  ))}
                </div>
              </div>
            </div>

            <div className="space-y-8 py-5">
              {/* ── Typography ── */}
              <div className="space-y-4">
                <SectionHeading>Typography</SectionHeading>
                <FieldRow
                  label="Heading Font"
                  description="Used for all headings across blocks."
                  error={errors.theme?.typography?.headingFont?.message}
                >
                  <Select
                    value={watchTypography?.headingFont}
                    onValueChange={(val) =>
                      setValue("theme.typography.headingFont", val ?? "", {
                        shouldDirty: true,
                      })
                    }
                  >
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder="Select font" />
                    </SelectTrigger>
                    <SelectContent>
                      {GOOGLE_FONTS.map((font) => (
                        <SelectItem key={font} value={font}>
                          {font}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </FieldRow>

                <FieldRow
                  label="Body Font"
                  description="Used for paragraphs and UI text. Usually matches heading font."
                  error={errors.theme?.typography?.bodyFont?.message}
                >
                  <Select
                    value={watchTypography?.bodyFont}
                    onValueChange={(val) =>
                      setValue("theme.typography.bodyFont", val ?? "", {
                        shouldDirty: true,
                      })
                    }
                  >
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder="Select font" />
                    </SelectTrigger>
                    <SelectContent>
                      {GOOGLE_FONTS.map((font) => (
                        <SelectItem key={font} value={font}>
                          {font}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </FieldRow>
              </div>

              {/* ── Brand ── */}
              <div className="space-y-4">
                <SectionHeading>Brand</SectionHeading>
                <FieldRow
                  label="Logo — Dark Version"
                  description="Used on light surfaces. This is the default."
                  error={errors.theme?.brand?.logoDark?.message}
                >
                  <div className="flex items-center gap-3">
                    {logoDark && (
                      <Image
                        src={logoDark as string}
                        alt="icon"
                        className="h-9 w-9 rounded-md border border-border object-contain p-1"
                        width={100}
                        height={100}
                      />
                    )}
                    <Input
                      type="file"
                      accept="image/*,image/svg+xml"
                      disabled={uploading}
                      className="cursor-pointer"
                      onChange={(e) => onFileUpload("theme.brand.logoDark", e)}
                    />

                    {logoDark && (
                      <button
                        type="button"
                        onClick={() => handleChange("theme.brand.logoDark", "")}
                        className="text-xs text-destructive hover:underline"
                      >
                        Remove
                      </button>
                    )}
                  </div>
                  {/* <Input
                  type="file"
                  {...register("theme.brand.logoDark")}
                  placeholder="/logo-dark.svg"
                /> */}
                </FieldRow>
                <FieldRow
                  label="Logo — Light Version"
                  description="Used on dark surfaces."
                  error={errors.theme?.brand?.logoLight?.message}
                >
                  <div className="flex items-center gap-3">
                    {logoLight && (
                      <Image
                        src={logoLight as string}
                        alt="icon"
                        className="h-9 w-9 rounded-md border border-border object-contain p-1"
                        width={100}
                        height={100}
                      />
                    )}
                    <Input
                      type="file"
                      accept="image/*,image/svg+xml"
                      disabled={uploading}
                      className="cursor-pointer"
                      onChange={(e) => onFileUpload("theme.brand.logoLight", e)}
                    />

                    {logoLight && (
                      <button
                        type="button"
                        onClick={() =>
                          handleChange("theme.brand.logoLight", "")
                        }
                        className="text-xs text-destructive hover:underline"
                      >
                        Remove
                      </button>
                    )}
                  </div>
                  {/* <Input
                  type="file"
                  {...register("theme.brand.logoLight")}
                  placeholder="/logo-light.svg"
                /> */}
                </FieldRow>
              </div>
            </div>
          </div>

          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
            >
              Cancel
            </Button>
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? "Saving..." : "Save Theme"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
