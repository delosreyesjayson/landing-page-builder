"use client"

import React from "react"
import Image from "next/image"
import { LogobarBlock as LogobarBlockType } from "@/types/block"

export function LogobarBlock({ block }: { block: LogobarBlockType }) {
  return (
    <section className="bg-[var(--color-section-surface)]">
      <div
        className="container mx-auto px-4 pt-20 pb-20 md:px-6 md:pt-32 lg:px-8"
        id={block.content.id}
      >
        {/* Heading */}
        <h1 className="mx-auto mb-12 max-w-[76%] text-center font-(family-name:--font-heading) text-[2.1rem] leading-tight font-normal tracking-[0] text-[var(--color-text-on-surface)] md:text-[3.4rem] lg:text-[3.75rem]">
          {block.content.heading}
        </h1>
        {/* <p className="mb-12 text-center text-xs font-medium tracking-wider text-[var(--color-text-on-surface)] uppercase">
          {block.content.heading}
        </p> */}

        {/* Brand Grid */}
        <div className="grid grid-cols-2 items-center justify-items-center gap-x-8 gap-y-10 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
          {block.content.lists?.map((brand, index) => (
            <div
              key={index}
              className="opacity-60 transition-opacity duration-200 hover:opacity-100"
            >
              <Image
                src={brand.image}
                alt="logo"
                width={120}
                height={40}
                className="h-8 w-auto object-contain grayscale"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
