"use client"
import { HeaderSettings as HeaderSettingType } from "@/types/setting"
import { X, GripVertical, Plus, Trash2 } from "lucide-react" // Install lucide-react first
import { Button } from "@/components/ui/button" // Replace with your button component

export function HeaderSettings({ setting }: { setting: HeaderSettingType }) {
  return (
    <div className="flex h-screen w-80 shrink-0 flex-col border-l border-gray-200 bg-white">
      {/* Header Section */}
      <div className="flex items-center justify-between border-b border-gray-200 p-4">
        <h2 className="text-sm font-semibold text-gray-900">Block Settings</h2>
        <Button variant="ghost" className="h-8 w-8 p-0">
          <X className="h-4 w-4 text-gray-500" />
        </Button>
      </div>

      {/* Selected Block Info */}
      <div className="border-b border-gray-200 p-4">
        <div className="mb-2 flex items-center gap-2">
          <div className="flex h-5 w-5 items-center justify-center rounded bg-gray-100">
            <span className="text-xs font-bold">⊞</span>
          </div>
          <span className="text-sm font-medium text-gray-900">Features</span>
        </div>
        <p className="text-xs text-gray-500">
          Displays a list of features with icons.
        </p>
      </div>

      {/* Form Fields Container */}
      <div className="flex-1 space-y-5 overflow-y-auto p-4">
        {/* Section Title */}
        <div className="space-y-2">
          <label className="text-xs font-medium text-gray-700">
            Section Title
          </label>
          <input
            type="text"
            value="FEATURES"
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 focus:outline-none"
          />
        </div>

        {/* Heading */}
        <div className="space-y-2">
          <label className="text-xs font-medium text-gray-700">Heading</label>
          <textarea
            rows={2}
            value="Everything you need to build amazing websites"
            className="w-full resize-none rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 focus:outline-none"
          />
        </div>

        {/* Features Section */}
        <div className="space-y-4">
          <h3 className="text-xs font-medium text-gray-700">Features</h3>

          {/* Feature Item 1 */}
          <div className="space-y-3 rounded-md border border-gray-200 p-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <GripVertical className="h-4 w-4 text-gray-400" />
                <span className="text-xs font-medium text-gray-700">1</span>
              </div>
              <Button
                variant="ghost"
                className="h-7 w-7 p-0 text-gray-400 hover:text-red-500"
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>

            {/* Icon Dropdown */}
            <div className="space-y-1">
              <label className="text-xs text-gray-500">Icon</label>
              <div className="relative">
                <select className="w-full appearance-none rounded-md border border-gray-300 px-3 py-2 pr-8 text-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 focus:outline-none">
                  <option selected>Lightning</option>
                  <option>Other Icon</option>
                </select>
                <span className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 text-gray-400">
                  ⌄
                </span>
              </div>
            </div>

            {/* Title Field */}
            <div className="space-y-1">
              <label className="text-xs text-gray-500">Title</label>
              <input
                type="text"
                value="Fast & Powerful"
                className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 focus:outline-none"
              />
            </div>

            {/* Description Field */}
            <div className="space-y-1">
              <label className="text-xs text-gray-500">Description</label>
              <textarea
                rows={2}
                value="Optimized for speed and performance."
                className="w-full resize-none rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 focus:outline-none"
              />
            </div>
          </div>

          {/* Feature Item 2 */}
          <div className="space-y-3 rounded-md border border-gray-200 p-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <GripVertical className="h-4 w-4 text-gray-400" />
                <span className="text-xs font-medium text-gray-700">2</span>
              </div>
              <Button
                variant="ghost"
                className="h-7 w-7 p-0 text-gray-400 hover:text-red-500"
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>

            {/* Icon Dropdown */}
            <div className="space-y-1">
              <label className="text-xs text-gray-500">Icon</label>
              <div className="relative">
                <select className="w-full appearance-none rounded-md border border-gray-300 px-3 py-2 pr-8 text-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 focus:outline-none">
                  <option selected>Pencil</option>
                  <option>Other Icon</option>
                </select>
                <span className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 text-gray-400">
                  ⌄
                </span>
              </div>
            </div>

            {/* Title Field */}
            <div className="space-y-1">
              <label className="text-xs text-gray-500">Title</label>
              <input
                type="text"
                value="Easy to Use"
                className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 focus:outline-none"
              />
            </div>

            {/* Description Field */}
            <div className="space-y-1">
              <label className="text-xs text-gray-500">Description</label>
              <textarea
                rows={2}
                value="Intuitive drag-and-drop editor for everyone."
                className="w-full resize-none rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 focus:outline-none"
              />
            </div>
          </div>

          {/* Add Feature Button */}
          <Button
            variant="ghost"
            className="flex items-center gap-2 rounded-md px-3 py-2 text-sm text-blue-600 hover:bg-blue-50 hover:text-blue-700"
          >
            <Plus className="h-4 w-4" />
            <span>Add Feature</span>
          </Button>
        </div>
      </div>
    </div>
  )
}
