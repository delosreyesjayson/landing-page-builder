"use client"

import { TestimonialsBlock as TestimonialsBlockType } from "@/types/block"

export function TestimonialsBlock({ block }: { block: TestimonialsBlockType }) {
  return (
    <section className="bg-[var(--color-section-bg-dark)]">
      <div
        className="container mx-auto px-4 pt-20 pb-20 md:px-6 md:pt-32 lg:px-8"
        id={block.content.id}
      >
        {/* Header */}
        <div className="mb-10 text-center">
          <span className="mb-6 inline-block rounded-full border border-[var(--color-cta-bg)] px-4 py-1 text-xs text-[var(--color-cta-bg)]">
            {block.content.eyebrowLabel}
          </span>
          <h2 className="mb-4 font-(family-name:--font-heading) text-[2.1rem] leading-[1.147] tracking-[0] text-[var(--color-heading-on-dark)] md:text-[3.4rem] lg:text-[3.75rem]">
            {block.content.heading}
          </h2>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {block.content.lists?.map((item, idx) => (
            <div
              key={idx}
              className="rounded-xl bg-[var(--color-section-surface)] p-7"
            >
              <p className="mb-8 font-(family-name:--font-body) text-base leading-relaxed text-[var(--color-body-on-surface)]">
                {item.quote}
              </p>
              <div>
                <p className="font-(family-name:--font-body) text-sm font-semibold text-[var(--color-text-on-surface)]">
                  {item.role}
                </p>
                <p className="font-(family-name:--font-body) text-xs text-[var(--color-text-on-surface)]">
                  {item.name}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
