"use client"

import Image from "next/image"
import { useState } from "react"
import { AudienceTabBlock as AudienceTabBlockType } from "@/types/block"

export function AudienceTabBlock({ block }: { block: AudienceTabBlockType }) {
  const [activeTab, setActiveTab] = useState(block.content.lists?.[0]?.id ?? "")

  const hasBgDark =
    typeof window !== "undefined" &&
    getComputedStyle(document.documentElement)
      .getPropertyValue("--theme-has-bg-dark")
      .trim() === "1"

  const headingColor = hasBgDark
    ? "var(--color-heading-on-dark)"
    : "var(--color-heading)"

  const bodyColor = hasBgDark
    ? "var(--color-body-on-dark)"
    : "var(--color-body)"

  return (
    <section className="bg-[var(--color-section-bg-dark)]">
      <div
        className="container mx-auto grid px-4 pt-20 pb-20 md:px-6 md:pt-32 lg:px-8"
        id={block.content.id}
      >
        <div className="max-w-[43.5rem]">
          <h1 className="mb-12 font-(family-name:--font-heading) text-[2.1rem] leading-[1.147] tracking-[0] text-[var(--color-heading-on-dark)] md:text-[3.4rem] lg:text-[3.75rem]">
            {block.content.heading}
          </h1>
        </div>
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-2">
          {/* Left: Heading + Tabs + Body */}
          <div>
            {/* Tab Navigation */}
            <div className="mb-8 space-y-1 font-(family-name:--font-body)">
              {block.content.lists?.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full border-b border-[#222222] py-3 text-left font-(family-name:--font-body) transition-colors duration-200 ${
                    activeTab === tab.id
                      ? "text-2xl font-medium text-[var(--color-link)]"
                      : "text-xl text-[var(--color-text-muted-on-dark)] hover:text-[var(--color-link-hover)]"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Tab Body */}
            <div className="max-w-md font-(family-name:--font-body) text-sm leading-relaxed text-[var(--color-body-on-dark)] opacity-80">
              {block.content.lists?.map((tab) => (
                <div
                  key={tab.id}
                  className={`transition-opacity duration-300 ${
                    activeTab === tab.id
                      ? "block opacity-100"
                      : "hidden opacity-0"
                  }`}
                >
                  {tab.body}
                </div>
              ))}
            </div>
            {/* Right Image */}
          </div>
          <div className="relative flex min-h-[400px]">
            <Image
              src={
                block.content.image ??
                "https://placehold.co/800x500/png?text=Add+Asset"
              }
              alt="Experts working on architectural designs"
              fill
              className="rounded-2xl object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
