"use client"

import { Trash } from "lucide-react"
import { Button } from "@/components/ui/button"
import { HeaderBlock } from "@/types/block"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { useProjectCTX } from "../project/project-provider"
import { Switch } from "../ui/switch"
import { BlockContentMap } from "@/schemas/BlockSchemas"
import Image from "next/image"
import { useState } from "react"

export function HeaderForm() {
  const { selectedBlock, updateBlock } = useProjectCTX()
  const [uploading, setUploading] = useState(false)

  // Guard clause - show empty state if no block is selected
  if (!selectedBlock) {
    return (
      <div className="flex h-screen w-80 shrink-0 flex-col border-l border-gray-200 bg-white">
        <div className="flex flex-1 items-center justify-center p-4 text-gray-500">
          Select a block to edit its settings
        </div>
      </div>
    )
  }

  // Safe type converter
  const currentContent =
    typeof selectedBlock?.content === "object" && selectedBlock.content !== null
      ? (selectedBlock.content as HeaderBlock["content"])
      : ({} as HeaderBlock["content"])

  // console.log("currentContent: ", currentContent)

  // Handle field changes
  const handleChange = (fieldName: string, value: string) => {
    if (!selectedBlock.id) return
    const updatedContent = {
      ...currentContent,
      [fieldName]: value,
    }
    updateBlock(selectedBlock.id, updatedContent as unknown as BlockContentMap)
  }

  // --- NEW FUNCTION TO HANDLE NESTED NAVLINKS ---
  const handleNavLinkChange = (
    index: number,
    fieldName: string, // e.g., 'label', 'url'
    value: string
  ) => {
    // Ensure navLinks exists and is an array
    if (!selectedBlock.id) return
    const navLinks = Array.isArray(currentContent.navLinks)
      ? [...currentContent.navLinks]
      : []

    // Create a new navLink object with the updated field
    navLinks[index] = {
      ...(navLinks[index] || {}), // Ensure it's an object
      [fieldName]: value,
    }

    const updatedContent = {
      ...currentContent,
      navLinks, // Replace the entire navLinks array with the updated one
    }
    updateBlock(selectedBlock.id, updatedContent as unknown as BlockContentMap)
  }

  // --- REMOVE NAVLINK FUNCTION ---
  const removeNavLink = (index: number) => {
    if (!selectedBlock.id) return
    const navLinks = Array.isArray(currentContent.navLinks)
      ? [...currentContent.navLinks]
      : []
    navLinks.splice(index, 1) // Remove the nav link at the specified index

    const updatedContent = {
      ...currentContent,
      navLinks,
    }
    updateBlock(selectedBlock.id, updatedContent as unknown as BlockContentMap)
  }

  // --- NEW FUNCTION TO HANDLE NESTED CTA ---
  const handleObjChange = (
    fieldName: string,
    value: string,
    parent: string
  ) => {
    if (!selectedBlock.id) return
    const content = currentContent as Record<string, unknown>

    const obj =
      typeof content[parent] === "object" && content[parent] !== null
        ? { ...content[parent] }
        : {}

    const updatedObj = {
      ...obj,
      [fieldName]: value,
    }

    const updatedContent = {
      ...currentContent,
      [parent]: updatedObj,
    }
    updateBlock(selectedBlock.id, updatedContent as unknown as BlockContentMap)
  }

  const onFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    setUploading(true)
    try {
      const form = new FormData()
      form.append("file", file)
      form.append("folder", "images")
      const res = await fetch("/api/upload", { method: "POST", body: form })
      const { url } = await res.json()
      handleChange("logoText", url)
    } catch {
      console.error("Upload failed")
    } finally {
      setUploading(false)
      e.target.value = ""
    }
  }

  return (
    <div className="flex h-screen w-80 shrink-0 flex-col border-l border-gray-200 bg-white">
      {/* Selected Block Info */}
      <div className="border-b border-gray-200 p-4">
        <div className="mb-2 flex items-center gap-2">
          <div className="flex h-5 w-5 items-center justify-center rounded bg-gray-100">
            <span className="text-xs font-bold">⊞</span>
          </div>
          <span className="text-sm font-medium text-gray-900 capitalize">
            {selectedBlock.block_type.replace(/_/g, " ")}
          </span>
        </div>
        <p className="text-xs text-gray-500">
          Edit block content and settings here
        </p>
      </div>

      {/* Form Fields Container */}
      <div className="flex-1 space-y-5 overflow-y-auto p-4">
        <div className="grid gap-2">
          <label className="text-xs font-medium text-gray-700">Id</label>
          <Input
            type="text"
            value={(currentContent.id as string) || ""}
            onChange={(e) => handleChange("id", e.target.value)}
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 focus:outline-none"
          />
        </div>
        <div className="flex items-center space-x-2">
          <Switch
            id="airplane-mode"
            checked={currentContent.sticky ?? false}
            onCheckedChange={(checked) =>
              handleChange("sticky", checked as unknown as string)
            }
          />
          <Label htmlFor="airplane-mode">Sticky Header</Label>
        </div>
        {/* Section Title */}
        <div className="grid gap-2">
          <label className="mb-1 block text-sm font-medium text-gray-700">
            Logo
          </label>

          <div className="flex items-center gap-3">
            {currentContent.logoText && (
              <Image
                src={currentContent.logoText as string}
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
              onChange={(e) => onFileUpload(e)}
            />

            {currentContent.logoText && (
              <button
                type="button"
                onClick={() => handleChange("logoText", "")}
                className="text-xs text-destructive hover:underline"
              >
                Remove
              </button>
            )}
          </div>
        </div>
        <div className="grid gap-2">
          <label className="text-xs font-medium text-gray-700">Links</label>
          <div className="grid gap-2">
            {currentContent.navLinks &&
              currentContent.navLinks.map((nav, i) => (
                <Card className="w-full" key={i}>
                  {" "}
                  {/* Adjust width as needed */}
                  <CardHeader className="flex flex-row items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <span className="text-sm font-semibold">
                        Link {i + 1}
                      </span>
                    </div>
                    <Button
                      size="icon"
                      variant="secondary"
                      onClick={() => removeNavLink(i)}
                    >
                      <Trash size={16} />
                    </Button>
                  </CardHeader>
                  <CardContent>
                    <div className="mb-4">
                      <label
                        htmlFor={`label${i}`}
                        className="mb-1 block text-sm font-medium text-gray-700"
                      >
                        Label
                      </label>
                      <Input
                        id={`label${i}`}
                        value={(nav.label as string) || ""}
                        onChange={(e) =>
                          handleNavLinkChange(i, "label", e.target.value)
                        }
                      />
                    </div>

                    <div>
                      <label
                        htmlFor={`url${{ i }}`}
                        className="mb-1 block text-sm font-medium text-gray-700"
                      >
                        Url
                      </label>
                      <Input
                        id={`url${{ i }}`}
                        value={(nav.url as string) || ""}
                        onChange={(e) =>
                          handleNavLinkChange(i, "url", e.target.value)
                        }
                      />
                    </div>
                  </CardContent>
                </Card>
              ))}
          </div>
        </div>
        <div className="grid gap-2">
          <label className="text-xs font-medium text-gray-700">CTA</label>
          <Card className="w-full">
            {" "}
            {/* Adjust width as needed */}
            <CardContent>
              <div className="mb-4">
                <label
                  htmlFor="ctaLabel"
                  className="mb-1 block text-sm font-medium text-gray-700"
                >
                  Label
                </label>
                <Input
                  id="ctaLabel"
                  value={(currentContent.cta?.label as string) || ""}
                  onChange={(e) =>
                    handleObjChange("label", e.target.value, "cta")
                  }
                />
              </div>

              <div>
                <label
                  htmlFor="ctaUrl"
                  className="mb-1 block text-sm font-medium text-gray-700"
                >
                  Url
                </label>
                <Input
                  id="ctaUrl"
                  value={(currentContent.cta?.url as string) || ""}
                  onChange={(e) =>
                    handleObjChange("url", e.target.value, "cta")
                  }
                />
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
