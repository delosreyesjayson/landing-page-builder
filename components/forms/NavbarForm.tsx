"use client"

import { Trash, Plus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Checkbox } from "@/components/ui/checkbox"
import { Switch } from "@/components/ui/switch"
import Image from "next/image"
import { useState } from "react"
import { useProjectCTX } from "../project/project-provider"
import { BlockContentMap } from "@/schemas/BlockSchemas"
// Import your types
import type {
  Navbar,
  NavbarLink,
  MegaMenuItem,
  NavbarCTA,
} from "@/schemas/BlockSchemas"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "../ui/select"

export function NavbarForm() {
  const { selectedBlock, updateBlock } = useProjectCTX()
  const [uploading, setUploading] = useState(false)

  if (!selectedBlock) {
    return (
      <div className="flex h-screen w-80 shrink-0 flex-col border-l border-gray-200 bg-white">
        <div className="flex flex-1 items-center justify-center p-4 text-gray-500">
          Select a block to edit its settings
        </div>
      </div>
    )
  }

  const currentContent: Navbar =
    typeof selectedBlock?.content === "object" && selectedBlock.content !== null
      ? (selectedBlock.content as Navbar)
      : {
          id: "",
          logoText: "",
          navLinks: [],
          cta: [],
          sticky: false,
        }

  // --- Base update ---
  const handleChange = <K extends keyof Navbar>(field: K, value: Navbar[K]) => {
    if (!selectedBlock.id) return
    updateBlock(selectedBlock.id, {
      ...currentContent,
      [field]: value,
    } as unknown as BlockContentMap)
  }

  // --- Update top-level nav link ---
  const handleNavLinkChange = <K extends keyof NavbarLink>(
    index: number,
    field: K,
    value: NavbarLink[K]
  ) => {
    // ✅ Fallback to empty array if navLinks is undefined
    const navLinks = [...(currentContent.navLinks ?? [])]
    navLinks[index] = { ...navLinks[index], [field]: value }
    handleChange("navLinks", navLinks)
  }

  // --- Update mega menu section (ONLY label, safe) ---
  const handleMegaSectionChange = (
    navIndex: number,
    sectionIndex: number,
    value: string
  ) => {
    // ✅ Fallback to empty array if navLinks is undefined
    const navLinks = [...(currentContent.navLinks ?? [])]
    const section = navLinks[navIndex]?.megamenu?.[sectionIndex]
    if (!section) return

    section.label = value
    handleChange("navLinks", navLinks)
  }

  // --- Update child item inside mega menu ---
  const handleMegaChildChange = <K extends keyof MegaMenuItem>(
    navIndex: number,
    sectionIndex: number,
    childIndex: number,
    field: K,
    value: MegaMenuItem[K]
  ) => {
    const navLinks = [...(currentContent.navLinks || [])]
    const children = navLinks[navIndex]?.megamenu?.[sectionIndex]?.children
    if (!children) return
    children[childIndex] = { ...children[childIndex], [field]: value }
    handleChange("navLinks", navLinks)
  }

  // --- Add / Remove helpers ---
  const addNavLink = () => {
    const newLink: NavbarLink = {
      isMegamenu: false,
      label: "",
      url: "",
      target: "_self",
      megamenu: [],
    }
    handleChange("navLinks", [...(currentContent.navLinks ?? []), newLink])
  }

  const removeNavLink = (index: number) => {
    const navLinks = [...(currentContent.navLinks ?? [])]
    navLinks.splice(index, 1)
    handleChange("navLinks", navLinks)
  }

  const addMegaSection = (navIndex: number) => {
    const navLinks = [...(currentContent.navLinks ?? [])]
    if (!navLinks[navIndex].megamenu) navLinks[navIndex].megamenu = []
    navLinks[navIndex].megamenu.push({ label: "", children: [] })
    handleChange("navLinks", navLinks)
  }

  const removeMegaSection = (navIndex: number, sectionIndex: number) => {
    const navLinks = [...(currentContent.navLinks ?? [])]
    navLinks[navIndex].megamenu?.splice(sectionIndex, 1)
    handleChange("navLinks", navLinks)
  }

  const addMegaChild = (navIndex: number, sectionIndex: number) => {
    const navLinks = [...(currentContent.navLinks ?? [])]
    const section = navLinks[navIndex]?.megamenu?.[sectionIndex]
    if (!section) return
    if (!section.children) section.children = []
    section.children.push({
      label: "",
      url: "",
      target: "_self",
    })
    handleChange("navLinks", navLinks)
  }

  const removeMegaChild = (
    navIndex: number,
    sectionIndex: number,
    childIndex: number
  ) => {
    const navLinks = [...(currentContent.navLinks ?? [])]
    navLinks[navIndex].megamenu?.[sectionIndex]?.children?.splice(childIndex, 1)
    handleChange("navLinks", navLinks)
  }

  // --- File upload ---
  const onFileUpload = async (
    e: React.ChangeEvent<HTMLInputElement>,
    setter: (url: string) => void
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
      setter(url)
    } catch (err) {
      console.error("Upload failed", err)
    } finally {
      setUploading(false)
      e.target.value = ""
    }
  }

  // --- Render ---
  return (
    <div className="flex h-screen w-80 shrink-0 flex-col border-l border-gray-200 bg-white">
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

      <div className="flex-1 space-y-5 overflow-y-auto p-4">
        {/* ID */}
        <div className="grid gap-2">
          <Label htmlFor="id">ID</Label>
          <Input
            id="id"
            value={currentContent.id || ""}
            onChange={(e) => handleChange("id", e.target.value)}
          />
        </div>

        {/* Sticky */}
        <div className="flex items-center gap-2">
          <Switch
            id="sticky"
            checked={currentContent.sticky ?? false}
            onCheckedChange={(val) => handleChange("sticky", val)}
          />
          <Label htmlFor="sticky">Sticky Header</Label>
        </div>

        {/* Logo */}
        <div className="grid gap-2">
          <Label>Logo</Label>
          <div className="flex items-center gap-3">
            {currentContent.logoText && (
              <Image
                src={currentContent.logoText}
                alt="Logo"
                width={40}
                height={40}
                className="h-9 w-9 rounded border object-contain p-1"
              />
            )}
            <Input
              type="file"
              accept="image/*,image/svg+xml"
              disabled={uploading}
              onChange={(e) =>
                onFileUpload(e, (url) => handleChange("logoText", url))
              }
            />
            {currentContent.logoText && (
              <Button
                size="sm"
                variant="ghost"
                onClick={() => handleChange("logoText", "")}
              >
                <Trash size={14} />
              </Button>
            )}
          </div>
        </div>

        {/* Nav Links */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <Label className="text-sm font-medium">Navigation Links</Label>
            <Button size="sm" variant="secondary" onClick={addNavLink}>
              <Plus size={14} className="mr-1" /> Add Link
            </Button>
          </div>

          {currentContent.navLinks &&
            currentContent.navLinks.map((nav, navIdx) => (
              <Card key={navIdx} className="space-y-3 p-3">
                <CardHeader className="flex flex-row items-center justify-between p-0">
                  <span className="text-sm font-semibold">
                    Link {navIdx + 1}
                  </span>
                  <Button
                    size="icon"
                    variant="ghost"
                    onClick={() => removeNavLink(navIdx)}
                  >
                    <Trash size={16} />
                  </Button>
                </CardHeader>

                <CardContent className="space-y-3 p-0">
                  {nav.isMegamenu && (
                    <div className="grid gap-2">
                      <Label>Column</Label>
                      <Select
                        value={nav.column ?? ""}
                        onValueChange={(value) =>
                          handleNavLinkChange(
                            navIdx,
                            "column",
                            value as "1" | "2"
                          )
                        }
                      >
                        <SelectTrigger className="w-full">
                          <SelectValue placeholder="Select column" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="1">1</SelectItem>
                          <SelectItem value="2">2</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  )}
                  <div className="grid gap-2">
                    <Label>Label</Label>
                    <Input
                      value={nav.label || ""}
                      onChange={(e) =>
                        handleNavLinkChange(navIdx, "label", e.target.value)
                      }
                    />
                  </div>

                  <div className="grid gap-2">
                    <Label>URL</Label>
                    <Input
                      value={nav.url || ""}
                      onChange={(e) =>
                        handleNavLinkChange(navIdx, "url", e.target.value)
                      }
                    />
                  </div>

                  <div className="flex items-center gap-2">
                    <Checkbox
                      id={`target-${navIdx}`}
                      checked={nav.target === "_blank"}
                      onCheckedChange={(val) =>
                        handleNavLinkChange(
                          navIdx,
                          "target",
                          val ? "_blank" : "_self"
                        )
                      }
                    />
                    <Label htmlFor={`target-${navIdx}`}>Open in new tab</Label>
                  </div>

                  <div className="flex items-center gap-2">
                    <Checkbox
                      id={`megamenu-${navIdx}`}
                      checked={nav.isMegamenu}
                      onCheckedChange={(val) =>
                        handleNavLinkChange(navIdx, "isMegamenu", val === true)
                      }
                    />
                    <Label htmlFor={`megamenu-${navIdx}`}>Has Mega Menu</Label>
                  </div>

                  {/* Mega Menu Editor */}
                  {nav.isMegamenu && (
                    <div className="mt-3 space-y-3 border-t pt-3">
                      <div className="flex items-center justify-between">
                        <Label className="text-sm font-medium">
                          Mega Menu Sections
                        </Label>
                        <Button
                          size="sm"
                          variant="secondary"
                          onClick={() => addMegaSection(navIdx)}
                        >
                          <Plus size={14} className="mr-1" /> Add Section
                        </Button>
                      </div>

                      {nav.megamenu?.map((section, secIdx) => (
                        <div
                          key={secIdx}
                          className="space-y-3 rounded border p-3"
                        >
                          <div className="flex items-center justify-between">
                            <Label>Section {secIdx + 1}</Label>
                            <Button
                              size="icon"
                              variant="ghost"
                              onClick={() => removeMegaSection(navIdx, secIdx)}
                            >
                              <Trash size={14} />
                            </Button>
                          </div>

                          <Input
                            placeholder="Section label"
                            value={section.label || ""}
                            onChange={(e) =>
                              handleMegaSectionChange(
                                navIdx,
                                secIdx,
                                e.target.value
                              )
                            }
                          />

                          <div className="mt-2 flex items-center justify-between">
                            <Label className="text-xs font-medium">
                              Section Items
                            </Label>
                            <Button
                              size="sm"
                              variant="ghost"
                              onClick={() => addMegaChild(navIdx, secIdx)}
                            >
                              <Plus size={12} className="mr-1" /> Add Item
                            </Button>
                          </div>

                          {section.children?.map((child, childIdx) => (
                            <div
                              key={childIdx}
                              className="space-y-2 rounded bg-gray-50 p-3"
                            >
                              <div className="flex items-center justify-between">
                                <span className="text-xs font-medium">
                                  Item {childIdx + 1}
                                </span>
                                <Button
                                  size="icon"
                                  variant="ghost"
                                  onClick={() =>
                                    removeMegaChild(navIdx, secIdx, childIdx)
                                  }
                                >
                                  <Trash size={14} />
                                </Button>
                              </div>

                              <div>
                                <Label className="text-xs">Icon</Label>
                                <div className="flex items-center gap-2">
                                  {child.icon && (
                                    <Image
                                      src={child.icon}
                                      alt="Icon"
                                      width={24}
                                      height={24}
                                      className="h-6 w-6 rounded border object-contain"
                                    />
                                  )}
                                  <Input
                                    type="file"
                                    accept="image/*,image/svg+xml"
                                    onChange={(e) =>
                                      onFileUpload(e, (url) =>
                                        handleMegaChildChange(
                                          navIdx,
                                          secIdx,
                                          childIdx,
                                          "icon",
                                          url
                                        )
                                      )
                                    }
                                  />
                                </div>
                              </div>

                              <div className="grid gap-2">
                                <Label className="text-xs">Label</Label>
                                <Input
                                  value={child.label || ""}
                                  onChange={(e) =>
                                    handleMegaChildChange(
                                      navIdx,
                                      secIdx,
                                      childIdx,
                                      "label",
                                      e.target.value
                                    )
                                  }
                                />
                              </div>

                              <div className="grid gap-2">
                                <Label className="text-xs">Description</Label>
                                <Input
                                  value={child.description || ""}
                                  onChange={(e) =>
                                    handleMegaChildChange(
                                      navIdx,
                                      secIdx,
                                      childIdx,
                                      "description",
                                      e.target.value
                                    )
                                  }
                                />
                              </div>

                              <div className="grid gap-2">
                                <Label className="text-xs">URL</Label>
                                <Input
                                  value={child.url || ""}
                                  onChange={(e) =>
                                    handleMegaChildChange(
                                      navIdx,
                                      secIdx,
                                      childIdx,
                                      "url",
                                      e.target.value
                                    )
                                  }
                                />
                              </div>

                              <div className="flex items-center gap-2">
                                <Checkbox
                                  id={`child-target-${navIdx}-${secIdx}-${childIdx}`}
                                  checked={child.target === "_blank"}
                                  onCheckedChange={(val) =>
                                    handleMegaChildChange(
                                      navIdx,
                                      secIdx,
                                      childIdx,
                                      "target",
                                      val ? "_blank" : "_self"
                                    )
                                  }
                                />
                                <Label
                                  htmlFor={`child-target-${navIdx}-${secIdx}-${childIdx}`}
                                  className="text-xs"
                                >
                                  Open in new tab
                                </Label>
                              </div>
                            </div>
                          ))}
                        </div>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
        </div>

        {/* CTA */}
        {/* Dynamic Call to Actions */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <Label className="text-sm font-medium">Call to Actions</Label>
            <Button
              size="sm"
              variant="secondary"
              onClick={() => {
                const newCta: NavbarCTA = {
                  variant: "default",
                  label: "",
                  url: "",
                  // ❌ removed target since it's not in your schema
                }
                handleChange("cta", [...(currentContent.cta ?? []), newCta])
              }}
            >
              <Plus size={14} className="mr-1" /> Add CTA
            </Button>
          </div>

          {currentContent.cta?.map((ctaItem, ctaIdx) => (
            <Card key={ctaIdx} className="w-full">
              <CardHeader className="flex flex-row items-center justify-between pb-0">
                <span className="text-sm font-semibold">CTA {ctaIdx + 1}</span>
                <Button
                  size="icon"
                  variant="ghost"
                  onClick={() => {
                    const updatedCtas = [...(currentContent.cta || [])]
                    updatedCtas.splice(ctaIdx, 1)
                    handleChange("cta", updatedCtas)
                  }}
                >
                  <Trash size={16} />
                </Button>
              </CardHeader>

              <CardContent className="space-y-3 p-3">
                {/* Input / Style */}
                <div className="grid gap-2">
                  <Label className="text-xs">Variant</Label>
                  <Select
                    value={ctaItem.variant || ""}
                    onValueChange={(newValue) => {
                      const updatedCtas = [...(currentContent.cta || [])]
                      updatedCtas[ctaIdx] = {
                        ...updatedCtas[ctaIdx],
                        variant: newValue as
                          | "outline"
                          | "default"
                          | "ghost"
                          | undefined,
                      }
                      handleChange("cta", updatedCtas)
                    }}
                  >
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder="Select a variant" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectGroup>
                        <SelectItem value="default">Default</SelectItem>
                        <SelectItem value="outline">Outline</SelectItem>
                        <SelectItem value="ghost">Ghost</SelectItem>
                      </SelectGroup>
                    </SelectContent>
                  </Select>
                  {/* <Input
                    value={ctaItem.variant || ""}
                    onChange={(e) => {
                      const updatedCtas = [...(currentContent.cta || [])]
                      updatedCtas[ctaIdx] = {
                        ...updatedCtas[ctaIdx],
                        variant: e.target.value as
                          | "outline"
                          | "default"
                          | undefined,
                      }
                      handleChange("cta", updatedCtas)
                    }}
                  /> */}
                </div>

                {/* Label */}
                <div className="grid gap-2">
                  <Label className="text-xs">Label</Label>
                  <Input
                    value={ctaItem.label || ""}
                    onChange={(e) => {
                      const updatedCtas = [...(currentContent.cta || [])]
                      updatedCtas[ctaIdx] = {
                        ...updatedCtas[ctaIdx],
                        label: e.target.value,
                      }
                      handleChange("cta", updatedCtas)
                    }}
                  />
                </div>

                {/* Type */}
                {/* <div>
                  <Label className="text-xs">Type</Label>
                  <Input
                    value={ctaItem.type || ""}
                    onChange={(e) => {
                      const updatedCtas = [...(currentContent.cta || [])]
                      updatedCtas[ctaIdx] = {
                        ...updatedCtas[ctaIdx],
                        type: e.target.value,
                      }
                      handleChange("cta", updatedCtas)
                    }}
                  />
                </div> */}

                {/* URL */}
                <div className="grid gap-2">
                  <Label className="text-xs">URL</Label>
                  <Input
                    value={ctaItem.url || ""}
                    onChange={(e) => {
                      const updatedCtas = [...(currentContent.cta || [])]
                      updatedCtas[ctaIdx] = {
                        ...updatedCtas[ctaIdx],
                        url: e.target.value,
                      }
                      handleChange("cta", updatedCtas)
                    }}
                  />
                </div>

                {/* Target */}
                {/* <div className="flex items-center gap-2">
                  <Checkbox
                    id={`cta-target-${ctaIdx}`}
                    checked={ctaItem.target === "_blank"}
                    onCheckedChange={(val) => {
                      const updatedCtas = [...(currentContent.cta || [])]
                      updatedCtas[ctaIdx] = {
                        ...updatedCtas[ctaIdx],
                        target: val ? "_blank" : "_self",
                      }
                      handleChange("cta", updatedCtas)
                    }}
                  />
                  <Label htmlFor={`cta-target-${ctaIdx}`} className="text-xs">
                    Open in new tab
                  </Label>
                </div> */}
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}
