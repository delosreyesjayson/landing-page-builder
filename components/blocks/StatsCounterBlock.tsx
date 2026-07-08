"use client"

import { StatsCounterBlock as StatsCounterBlockType } from "@/types/block"

export function StatsCounterBlock({ block }: { block: StatsCounterBlockType }) {
  return (
    <section className="bg-[var(--color-section-bg-dark)]">
      <div
        className="container mx-auto px-4 pt-20 pb-20 md:px-6 md:pt-32 lg:px-8"
        id={block.content.id}
      >
        {/* Heading */}
        <h1 className="mb-16 text-center font-(family-name:--font-heading) text-[2.1rem] leading-[1.147] tracking-[0] text-[var(--color-heading-on-dark)] md:text-[3.4rem] lg:text-[3.75rem]">
          {block.content.heading}
        </h1>
        {/* <h2 className="mb-16 max-w-2xl text-[clamp(2rem,4vw,3rem)] font-(family-name:--font-heading) font-normal text-[var(--color-heading-on-dark)]">
          {block.content.heading}
        </h2> */}

        {/* Stats Grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {block.content.lists?.map((stat, idx) => (
            <div
              key={idx}
              className="flex flex-col justify-between border border-[var(--color-cta-bg)] border-[var(--color-heading-on-dark)] p-6"
            >
              <p className="mb-8 font-(family-name:--font-heading) text-[clamp(2.5rem,5vw,4rem)] font-bold text-[var(--color-heading-on-dark)]">
                {stat.data}
              </p>
              <h3 className="mb-2 font-(family-name:--font-heading) text-lg font-semibold text-[var(--color-body-on-dark)]">
                {stat.label}
              </h3>
              <p className="font-(family-name:--font-body) text-sm leading-relaxed text-[var(--color-body-on-dark)]">
                {stat.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
