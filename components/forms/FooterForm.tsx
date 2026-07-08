"use client"

import { Trash } from "lucide-react"
import { Button } from "@/components/ui/button"
import { FooterBlock } from "@/types/block"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { useProjectCTX } from "../project/project-provider"
import { BlockContentMap } from "@/schemas/BlockSchemas"
import Image from "next/image"
import { useState } from "react"

export function FooterForm() {
  const { selectedBlock, updateBlock } = useProjectCTX()
  const [uploading, setUploading] = useState(false)
  const [socialUploading, setSocialUploading] = useState<
    Record<number, boolean>
  >({})
  if (!selectedBlock) {
    return (
      <div className="flex h-full min-h-0 w-full flex-col border-gray-200 bg-white md:h-screen md:w-80 md:shrink-0 md:border-l">
        <div className="flex flex-1 items-center justify-center p-4 text-gray-500">
          Select a block to edit its settings
        </div>
      </div>
    )
  }

  const currentContent =
    typeof selectedBlock?.content === "object" && selectedBlock.content !== null
      ? (selectedBlock.content as FooterBlock["content"])
      : ({} as FooterBlock["content"])

  const handleChange = (fieldName: string, value: string) => {
    if (!selectedBlock.id) return
    const updatedContent = { ...currentContent, [fieldName]: value }
    updateBlock(selectedBlock.id, updatedContent as unknown as BlockContentMap)
  }

  const handleNavLinkChange = (
    index: number,
    fieldName: string,
    value: string
  ) => {
    if (!selectedBlock.id) return
    const navLinks = Array.isArray(currentContent.navLinks)
      ? [...currentContent.navLinks]
      : []
    navLinks[index] = { ...(navLinks[index] || {}), [fieldName]: value }
    updateBlock(selectedBlock.id, {
      ...currentContent,
      navLinks,
    } as unknown as BlockContentMap)
  }
  const handleSocialChange = (
    index: number,
    fieldName: string,
    value: string
  ) => {
    if (!selectedBlock.id) return
    const socials = Array.isArray(currentContent.socials)
      ? [...currentContent.socials]
      : []
    socials[index] = { ...(socials[index] || {}), [fieldName]: value }
    updateBlock(selectedBlock.id, {
      ...currentContent,
      socials,
    } as unknown as BlockContentMap)
  }

  const removeNavLink = (index: number) => {
    if (!selectedBlock.id) return
    const navLinks = Array.isArray(currentContent.navLinks)
      ? [...currentContent.navLinks]
      : []
    navLinks.splice(index, 1)
    updateBlock(selectedBlock.id, {
      ...currentContent,
      navLinks,
    } as unknown as BlockContentMap)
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
    updateBlock(selectedBlock.id, {
      ...currentContent,
      [parent]: { ...obj, [fieldName]: value },
    } as unknown as BlockContentMap)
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
      handleChange("logo", url)
    } catch {
      console.error("Upload failed")
    } finally {
      setUploading(false)
      e.target.value = ""
    }
  }

  const onSocialFileUpload = async (
    i: number,
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0]
    if (!file) return
    setSocialUploading((prev) => ({ ...prev, [i]: true }))
    try {
      const form = new FormData()
      form.append("file", file)
      form.append("folder", "icons")
      const res = await fetch("/api/upload", { method: "POST", body: form })
      const { url } = await res.json()
      handleSocialChange(i, "icon", url)
    } catch {
      console.error("Upload failed")
    } finally {
      setSocialUploading((prev) => ({ ...prev, [i]: false }))
      e.target.value = ""
    }
  }

  return (
    <div className="flex h-full min-h-0 w-full flex-col border-gray-200 bg-white md:h-screen md:w-80 md:shrink-0 md:border-l">
      {/* Header */}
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

      {/* Form Fields */}
      <div className="flex-1 space-y-5 overflow-y-auto p-4">
        {/* Logo */}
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
          <label className="mb-1 block text-sm font-medium text-gray-700">
            Icon
          </label>

          <div className="flex items-center gap-3">
            {currentContent.logo && (
              <Image
                src={currentContent.logo as string}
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

            {currentContent.logo && (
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

        {/* Copyright */}
        <div className="grid gap-2">
          <label className="text-xs font-medium text-gray-700">Copyright</label>
          <Input
            type="text"
            value={(currentContent.copyright as string) || ""}
            onChange={(e) => handleChange("copyright", e.target.value)}
          />
        </div>

        {/* Policy */}
        <div className="grid gap-2">
          <label className="text-xs font-medium text-gray-700">Policy</label>
          <Card className="w-full">
            <CardContent className="pt-4">
              <div className="mb-4">
                <label className="mb-1 block text-sm font-medium text-gray-700">
                  Name
                </label>
                <Input
                  value={(currentContent.policy?.name as string) || ""}
                  onChange={(e) =>
                    handleObjChange("name", e.target.value, "policy")
                  }
                />
              </div>
              <div>
                <label className="mb-1 block text-sm font-medium text-gray-700">
                  URL
                </label>
                <Input
                  value={(currentContent.policy?.url as string) || ""}
                  onChange={(e) =>
                    handleObjChange("url", e.target.value, "policy")
                  }
                />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Nav Links */}
        <div className="grid gap-2">
          <label className="text-xs font-medium text-gray-700">Links</label>
          <div className="grid gap-2">
            {currentContent.navLinks?.map((nav, i) => (
              <Card className="w-full" key={i}>
                <CardHeader className="flex flex-row items-center justify-between py-3">
                  <span className="text-sm font-semibold">Link {i + 1}</span>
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
                      htmlFor={`label-${i}`}
                      className="mb-1 block text-sm font-medium text-gray-700"
                    >
                      Label
                    </label>
                    <Input
                      id={`label-${i}`}
                      value={(nav.label as string) || ""}
                      onChange={(e) =>
                        handleNavLinkChange(i, "label", e.target.value)
                      }
                    />
                  </div>
                  <div>
                    <label
                      htmlFor={`url-${i}`}
                      className="mb-1 block text-sm font-medium text-gray-700"
                    >
                      URL
                    </label>
                    <Input
                      id={`url-${i}`}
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
          <label className="text-xs font-medium text-gray-700">Socials</label>
          <div className="grid gap-2">
            {currentContent.socials?.map((social, i) => (
              <Card className="w-full" key={i}>
                <CardHeader className="flex flex-row items-center justify-between py-3">
                  <span className="text-sm font-semibold">Social {i + 1}</span>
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
                    <label className="mb-1 block text-sm font-medium text-gray-700">
                      Icon
                    </label>

                    <div className="flex items-center gap-3">
                      {social.icon && (
                        <Image
                          src={social.icon as string}
                          alt="icon"
                          className="h-9 w-9 rounded-md border border-border object-contain p-1"
                          width={100}
                          height={100}
                        />
                      )}

                      <Input
                        type="file"
                        accept="image/*,image/svg+xml"
                        disabled={socialUploading[i]}
                        className="cursor-pointer"
                        onChange={(e) => onSocialFileUpload(i, e)}
                      />

                      {social.icon && (
                        <button
                          type="button"
                          onClick={() => handleSocialChange(i, "icon", "")}
                          className="text-xs text-destructive hover:underline"
                        >
                          Remove
                        </button>
                      )}
                    </div>
                  </div>
                  <div>
                    <label
                      htmlFor={`url-${i}`}
                      className="mb-1 block text-sm font-medium text-gray-700"
                    >
                      URL
                    </label>
                    <Input
                      id={`url-${i}`}
                      value={(social.url as string) || ""}
                      onChange={(e) =>
                        handleSocialChange(i, "url", e.target.value)
                      }
                    />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* CTA */}
        {/* <div className="grid gap-2">
          <label className="text-xs font-medium text-gray-700">CTA</label>
          <Card className="w-full">
            <CardContent className="pt-4">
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
                  URL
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
        </div> */}
      </div>
    </div>
  )
}
