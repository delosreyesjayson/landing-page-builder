"use client"

import { Trash } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  AlternatingImageBlock,
  AudienceTabBlock,
  EmailCaptureBlock,
  HeaderBlock,
  IntroBlock,
  SymptomChecklistBlock,
} from "@/types/block"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { useProjectCTX } from "../project/project-provider"
import { Switch } from "../ui/switch"
import { BlockContentMap, EmailCapture } from "@/schemas/BlockSchemas"
import Image from "next/image"
import { useState } from "react"

export function SymptomChecklistForm() {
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
      ? (selectedBlock.content as SymptomChecklistBlock["content"])
      : ({} as SymptomChecklistBlock["content"])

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

  const handleListsChange = (
    index: number,
    fieldName: string, // e.g., 'label', 'url'
    value: string
  ) => {
    // Ensure navLinks exists and is an array
    if (!selectedBlock.id) return
    const lists = Array.isArray(currentContent.lists)
      ? [...currentContent.lists]
      : []

    // Create a new navLink object with the updated field
    lists[index] = {
      ...(lists[index] || {}), // Ensure it's an object
      [fieldName]: value,
    }

    const updatedContent = {
      ...currentContent,
      lists, // Replace the entire navLinks array with the updated one
    }
    updateBlock(selectedBlock.id, updatedContent as unknown as BlockContentMap)
  }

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
      handleChange("image", url)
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
        {/* Section Title */}
        <div className="grid gap-2">
          <label className="text-xs font-medium text-gray-700">Id</label>
          <Input
            type="text"
            value={(currentContent.id as string) || ""}
            onChange={(e) => handleChange("id", e.target.value)}
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 focus:outline-none"
          />
        </div>

        <div className="grid gap-2">
          <label className="mb-1 block text-sm font-medium text-gray-700">
            Icon
          </label>

          <div className="flex items-center gap-3">
            {currentContent.image && (
              <Image
                src={currentContent.image as string}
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

            {currentContent.image && (
              <button
                type="button"
                onClick={() => handleChange("image", "")}
                className="text-xs text-destructive hover:underline"
              >
                Remove
              </button>
            )}
          </div>
        </div>
        <div className="grid gap-2">
          <label className="text-xs font-medium text-gray-700">
            Eyebrow Label
          </label>
          <Input
            type="text"
            value={(currentContent.eyebrowLabel as string) || ""}
            onChange={(e) => handleChange("eyebrowLabel", e.target.value)}
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 focus:outline-none"
          />
        </div>
        <div className="grid gap-2">
          <label className="text-xs font-medium text-gray-700">Heading</label>
          <Input
            type="text"
            value={(currentContent.heading as string) || ""}
            onChange={(e) => handleChange("heading", e.target.value)}
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 focus:outline-none"
          />
        </div>
        <div className="grid gap-2">
          <label className="text-xs font-medium text-gray-700">
            Subheading
          </label>
          <Input
            type="text"
            value={(currentContent.subheading as string) || ""}
            onChange={(e) => handleChange("subheading", e.target.value)}
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 focus:outline-none"
          />
        </div>
        <div className="grid gap-2">
          <label className="text-xs font-medium text-gray-700">Lists</label>
          <div className="grid gap-2">
            {currentContent.lists &&
              currentContent.lists.map((nav, i) => (
                <Card className="w-full" key={i}>
                  {" "}
                  {/* Adjust width as needed */}
                  <CardHeader className="flex flex-row items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <span className="text-sm font-semibold">
                        List {i + 1}
                      </span>
                    </div>
                    {/* <Button
                      size="icon"
                      variant="secondary"
                      onClick={() => removeNavLink(i)}
                    >
                      <Trash size={16} />
                    </Button> */}
                  </CardHeader>
                  <CardContent>
                    <div className="mb-4">
                      <label
                        htmlFor={`label${i}`}
                        className="mb-1 block text-sm font-medium text-gray-700"
                      >
                        Icon
                      </label>
                      <Input
                        id={`label${i}`}
                        value={(nav.icon as string) || ""}
                        onChange={(e) =>
                          handleListsChange(i, "icon", e.target.value)
                        }
                      />
                    </div>
                    <div className="mb-4">
                      <label
                        htmlFor={`label${i}`}
                        className="mb-1 block text-sm font-medium text-gray-700"
                      >
                        Heading
                      </label>
                      <Input
                        id={`label${i}`}
                        value={(nav.heading as string) || ""}
                        onChange={(e) =>
                          handleListsChange(i, "heading", e.target.value)
                        }
                      />
                    </div>

                    <div>
                      <label
                        htmlFor={`url${{ i }}`}
                        className="mb-1 block text-sm font-medium text-gray-700"
                      >
                        Body
                      </label>
                      <Input
                        id={`url${{ i }}`}
                        value={(nav.body as string) || ""}
                        onChange={(e) =>
                          handleListsChange(i, "body", e.target.value)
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
