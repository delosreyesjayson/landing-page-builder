"use client"

import { IntroBlock as IntroBlockType } from "@/types/block"

export function IntroBlock({ block }: { block: IntroBlockType }) {
  return (
    <section className="bg-[var(--color-section-bg-dark)]">
      <div
        className="container mx-auto px-6 pt-20 pb-20 md:px-12 md:pt-32 lg:px-8"
        id={block.content.id}
      >
        {/* Eyebrow badge */}
        <span className="mb-6 inline-block rounded-full border border-[var(--color-cta-bg)] px-4 py-1 font-(family-name:--font-body) text-xs text-[var(--color-cta-bg)]">
          {block.content.eyebrowLabel}
        </span>

        {/* Heading */}
        <h1 className="mb-4 font-(family-name:--font-heading) text-[2.1rem] leading-[1.147] tracking-[0] text-[var(--color-text-on-dark)] md:text-[3.4rem] lg:text-[3.75rem]">
          {block.content.headline}
        </h1>

        {/* Body */}
        <div className="mb-6 font-(family-name:--font-body) leading-[1.5] font-normal tracking-normal text-[var(--color-body-on-dark)] md:text-xl">
          {block.content.body}
        </div>
      </div>
    </section>
  )
}
