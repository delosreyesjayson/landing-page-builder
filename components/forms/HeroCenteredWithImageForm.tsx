"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { useProjectCTX } from "../project/project-provider"

import type { HeroBlock } from "@/types/block"
import { BlockContentMap } from "@/schemas/BlockSchemas"
import { useState } from "react"
import Image from "next/image"

export function HeroCenteredWithImageForm() {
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
      ? (selectedBlock.content as HeroBlock["content"])
      : ({} as HeroBlock["content"])

  // const currentContent = getContent()

  // Handle field changes
  const handleChange = (fieldName: string, value: string) => {
    if (!selectedBlock.id) return
    const updatedContent = {
      ...currentContent,
      [fieldName]: value,
    }
    updateBlock(selectedBlock.id, updatedContent as unknown as BlockContentMap)
  }

  // --- NEW FUNCTION TO HANDLE NESTED CTA ---
  const handleCtaChange = (fieldName: string, value: string) => {
    if (!selectedBlock.id) return
    // Ensure cta exists and is an object
    const cta =
      typeof currentContent.cta === "object" && currentContent.cta !== null
        ? { ...currentContent.cta }
        : {}

    const updatedCta = {
      ...cta,
      [fieldName]: value,
    }

    const updatedContent = {
      ...currentContent,
      cta: updatedCta, // Replace the entire cta object with the updated one
    }
    updateBlock(selectedBlock.id, updatedContent as unknown as BlockContentMap)
  }

  const onFileUpload = async (
    field: string,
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

  return (
    <div className="flex h-screen w-80 shrink-0 flex-col border-l border-gray-200 bg-white">
      {/* Selected Block Info */}
      <div className="border-b border-gray-200 p-4">
        <div className="mb-2 flex items-center gap-2">
          <div className="flex h-5 w-5 items-center justify-center rounded bg-gray-100">
            <span className="text-xs font-bold">⊞</span>
          </div>
          <span className="text-sm font-medium text-gray-900 capitalize">
            {selectedBlock.block_type.split("_").join(" ")}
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
          <label className="mb-1 block text-xs font-medium text-gray-700">
            Center Image
          </label>

          <div className="flex items-center gap-3">
            {currentContent.center_image && (
              <Image
                src={currentContent.center_image as string}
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
              onChange={(e) => onFileUpload("center_image", e)}
            />

            {currentContent.center_image && (
              <button
                type="button"
                onClick={() => handleChange("center_image", "")}
                className="text-xs text-destructive hover:underline"
              >
                Remove
              </button>
            )}
          </div>
        </div>
        <div className="grid gap-2">
          <label className="mb-1 block text-xs font-medium text-gray-700">
            Left Image
          </label>

          <div className="flex items-center gap-3">
            {currentContent.left_image && (
              <Image
                src={currentContent.left_image as string}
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
              onChange={(e) => onFileUpload("left_image", e)}
            />

            {currentContent.left_image && (
              <button
                type="button"
                onClick={() => handleChange("left_image", "")}
                className="text-xs text-destructive hover:underline"
              >
                Remove
              </button>
            )}
          </div>
        </div>
        <div className="grid gap-2">
          <label className="mb-1 block text-xs font-medium text-gray-700">
            Right Image
          </label>

          <div className="flex items-center gap-3">
            {currentContent.right_image && (
              <Image
                src={currentContent.right_image as string}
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
              onChange={(e) => onFileUpload("right_image", e)}
            />

            {currentContent.right_image && (
              <button
                type="button"
                onClick={() => handleChange("right_image", "")}
                className="text-xs text-destructive hover:underline"
              >
                Remove
              </button>
            )}
          </div>
        </div>
        <div className="grid gap-2">
          <label className="text-xs font-medium text-gray-700">headline</label>
          <Input
            type="text"
            value={currentContent.headline || ""}
            onChange={(e) => handleChange("headline", e.target.value)}
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 focus:outline-none"
          />
        </div>
        <div className="grid gap-2">
          <label className="text-xs font-medium text-gray-700">Subhead</label>
          <Input
            type="text"
            value={(currentContent.subhead as string) || ""}
            onChange={(e) => handleChange("subhead", e.target.value)}
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 focus:outline-none"
          />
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
                  className="mb-1 block text-xs font-medium text-gray-700"
                >
                  Label
                </label>
                <Input
                  id="ctaLabel"
                  value={(currentContent.cta?.label as string) || ""}
                  onChange={(e) => handleCtaChange("label", e.target.value)}
                />
              </div>

              <div>
                <label
                  htmlFor="ctaUrl"
                  className="mb-1 block text-xs font-medium text-gray-700"
                >
                  Url
                </label>
                <Input
                  id="ctaUrl"
                  value={(currentContent.cta?.url as string) || ""}
                  onChange={(e) => handleCtaChange("url", e.target.value)}
                />
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
