// components/AdviceForm.js
"use client"
import { z } from "zod"

import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"

import { useState } from "react"
import { Switch } from "../ui/switch"
import { Label } from "../ui/label"
import { Input } from "../ui/input"
import { useProjectCTX } from "../project/project-provider"
import { Block, LeadFormBlock } from "@/types/block"
import { BlockContentMap } from "@/schemas/BlockSchemas"

const states = [
  "Australian Capital Territory",
  "New South Wales",
  "Northern Territory",
  "Queensland",
  "South Australia",
  "Tasmania",
  "Victoria",
  "Western Australia",
]

export default function LeadForm() {
  const { selectedBlock, updateBlock } = useProjectCTX()
  // const [currentContent, setCurrentContent] = useState<LeadFormBlock>(
  //   typeof selectedBlock === "object" && selectedBlock !== null
  //     ? (selectedBlock as LeadFormBlock)
  //     : ({} as LeadFormBlock)
  // )

  // const getContent = (): LeadFormBlock => {
  //   if (typeof selectedBlock === "object" && selectedBlock !== null) {
  //     return selectedBlock as LeadFormBlock
  //   }
  //   return {} as LeadFormBlock
  // }

  // const currentContent = getContent()

  const currentContent =
    typeof selectedBlock?.content === "object" && selectedBlock.content !== null
      ? (selectedBlock.content as LeadFormBlock["content"])
      : ({} as LeadFormBlock["content"])

  const fields = currentContent.fields ?? {}
  const firstNameShow = fields.firstName?.show ?? false
  const lastNameShow = fields.lastName?.show ?? false
  const phone = fields.phone?.show ?? false
  const state = fields.state?.show ?? false
  const message = fields.message?.show ?? false

  const handleChange = (fieldName: string, value: string) => {
    if (!selectedBlock?.id) return

    const updatedContent = {
      ...currentContent,
      [fieldName]: value,
    }
    updateBlock(selectedBlock.id, updatedContent as unknown as BlockContentMap)
  }

  const handleObjChange = (
    fieldName: string,
    value: string,
    parent: string
  ) => {
    // Ensure cta exists and is an object
    if (!selectedBlock?.id) return
    const obj =
      typeof currentContent?.cta === "object" && currentContent?.cta !== null
        ? { ...currentContent?.cta }
        : {}

    const updatedObj = {
      ...obj,
      [fieldName]: value,
    }

    const updatedContent = {
      ...currentContent,
      [parent]: updatedObj, // Replace the entire cta object with the updated one
    }
    updateBlock(selectedBlock.id, updatedContent as unknown as BlockContentMap)
  }

  const handleToggleField = (
    fieldName: "firstName" | "lastName" | "phone" | "state" | "message",
    checked: boolean
  ) => {
    if (!selectedBlock?.id) return
    const updatedContent = {
      ...currentContent,
      fields: {
        ...currentContent.fields,
        [fieldName]: {
          value: currentContent.fields?.[fieldName]?.value ?? "",
          show: checked,
        },
      },
    }
    updateBlock(selectedBlock.id, updatedContent as unknown as BlockContentMap)
  }

  if (!selectedBlock) {
    return (
      <div className="flex h-screen w-80 shrink-0 flex-col border-l border-gray-200 bg-white">
        <div className="flex flex-1 items-center justify-center p-4 text-gray-500">
          Select a block to edit its settings
        </div>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-md space-y-5 rounded-xl bg-white p-6 shadow-md">
      <form className="space-y-4">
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
          <label className="text-xs font-medium text-gray-700">Headline</label>
          <Input
            type="text"
            value={(currentContent.headline as string) || ""}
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
          <label className="text-xs font-medium text-gray-700">
            Button Label
          </label>
          <Input
            type="text"
            value={(currentContent.cta?.label as string) || ""}
            onChange={(e) => handleObjChange("label", e.target.value, "cta")}
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 focus:outline-none"
          />
        </div>
        <div className="grid gap-2">
          <label className="text-xs font-medium text-gray-700">
            Privacy line
          </label>
          <Input
            type="text"
            value={(currentContent.privacy as string) || ""}
            onChange={(e) => handleChange("privacy", e.target.value)}
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 focus:outline-none"
          />
        </div>
        {/* First Name */}
        <div className="flex items-center space-x-2">
          <Switch
            id="first-name-toggle"
            checked={firstNameShow}
            onCheckedChange={(checked) =>
              handleToggleField("firstName", checked)
            }
          />
          <Label htmlFor="first-name-toggle">First Name</Label>
        </div>
        <div className="flex items-center space-x-2">
          <Switch
            id="last-name-toggle"
            checked={lastNameShow}
            onCheckedChange={(checked) =>
              handleToggleField("lastName", checked)
            }
          />
          <Label htmlFor="last-name-toggle">Last Name</Label>
        </div>
        <div className="flex items-center space-x-2">
          <Switch
            id="phone"
            checked={phone}
            onCheckedChange={(checked) => handleToggleField("phone", checked)}
          />
          <Label htmlFor="phone">Phone</Label>
        </div>
        <div className="flex items-center space-x-2">
          <Switch
            id="state"
            checked={state}
            onCheckedChange={(checked) => handleToggleField("state", checked)}
          />
          <Label htmlFor="state">State</Label>
        </div>
        <div className="flex items-center space-x-2">
          <Switch
            id="state"
            checked={message}
            onCheckedChange={(checked) => handleToggleField("message", checked)}
          />
          <Label htmlFor="message">Message</Label>
        </div>
      </form>
    </div>
  )
}
