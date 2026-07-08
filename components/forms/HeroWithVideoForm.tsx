"use client"

import { Hero, HeroSplitWithForm } from "@/types/block"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { useProjectCTX } from "../project/project-provider"
import { BlockContentMap } from "@/schemas/BlockSchemas"
import Image from "next/image"
import { useState } from "react"

export function HeroWithVideoForms() {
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
      ? (selectedBlock.content as Hero["content"])
      : ({} as Hero["content"])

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

  const handleCtaChange = (
    index: number,
    fieldName: string, // e.g., 'label', 'url'
    value: string
  ) => {
    // Ensure navLinks exists and is an array
    if (!selectedBlock.id) return
    const cta = Array.isArray(currentContent.cta) ? [...currentContent.cta] : []

    // Create a new navLink object with the updated field
    cta[index] = {
      ...(cta[index] || {}), // Ensure it's an object
      [fieldName]: value,
    }

    const updatedContent = {
      ...currentContent,
      cta, // Replace the entire navLinks array with the updated one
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
      form.append("folder", "videos")
      const res = await fetch("/api/upload", { method: "POST", body: form })
      const { url } = await res.json()
      handleChange("video", url)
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
        <div className="mb-4">
          <label className="text-xs font-medium text-gray-700">Video</label>

          <div className="flex items-center gap-3">
            {currentContent.video && (
              <video
                src={currentContent.video as string}
                className="h-9 w-9 rounded-md border border-border object-cover p-1"
                autoPlay
                loop
              ></video>
            )}

            <Input
              type="file"
              accept="video/*"
              disabled={uploading}
              className="cursor-pointer"
              onChange={(e) => onFileUpload(e)}
            />

            {currentContent.video && (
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
          <label className="text-xs font-medium text-gray-700">Headline</label>
          <Input
            type="text"
            value={(currentContent.headline as string) || ""}
            onChange={(e) => handleChange("headline", e.target.value)}
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 focus:outline-none"
          />
        </div>
        <div className="grid gap-2">
          <label className="text-xs font-medium text-gray-700">
            Main Title
          </label>
          <Input
            type="text"
            value={(currentContent.mainTitle as string) || ""}
            onChange={(e) => handleChange("mainTitle", e.target.value)}
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 focus:outline-none"
          />
        </div>
        <div className="grid gap-2">
          <label className="text-xs font-medium text-gray-700">
            Description
          </label>
          <Input
            type="text"
            value={(currentContent.description as string) || ""}
            onChange={(e) => handleChange("description", e.target.value)}
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 focus:outline-none"
          />
        </div>

        {currentContent.cta &&
          currentContent.cta.map((item, i) => (
            <Card key={i}>
              <CardHeader>{item.input}</CardHeader>
              <CardContent>
                <div className="flex flex-col gap-5">
                  <div className="grid gap-2">
                    <label className="text-xs font-medium text-gray-700">
                      Label
                    </label>
                    <Input
                      type="text"
                      value={(item.label as string) || ""}
                      onChange={(e) =>
                        handleCtaChange(i, "label", e.target.value)
                      }
                      className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 focus:outline-none"
                    />
                  </div>
                  <div className="grid gap-2">
                    <label className="text-xs font-medium text-gray-700">
                      Url
                    </label>
                    <Input
                      type="text"
                      value={(item.url as string) || ""}
                      onChange={(e) =>
                        handleCtaChange(i, "url", e.target.value)
                      }
                      className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 focus:outline-none"
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
      </div>
    </div>
  )
}
