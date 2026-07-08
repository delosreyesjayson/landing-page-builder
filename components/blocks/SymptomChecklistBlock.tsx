"use client"

import Image from "next/image"
import { SymptomChecklistBlock as SymptomChecklistBlockType } from "@/types/block"
import ImageWithFallback from "../shared/ImageWithFallback"
import { Button } from "../ui/button"

export function SymptomChecklistBlock({
  block,
}: {
  block: SymptomChecklistBlockType
}) {
  return (
    <section className="bg-[var(--color-section-bg-dark)]">
      <div
        className="container mx-auto px-4 pt-20 pb-20 md:px-6 md:pt-32 lg:px-8"
        id={block.content.id}
      >
        {/* Header */}
        <div className="mb-12 text-center">
          <div className="mb-4 flex justify-center">
            <span className="mb-6 inline-block rounded-full border border-[var(--color-cta-bg)] px-4 py-1 text-xs text-[var(--color-cta-bg)]">
              {block.content.eyebrowLabel}
            </span>
          </div>
          <h2 className="mb-3 font-(family-name:--font-heading) text-[2.1rem] leading-[1.147] tracking-[0] text-[var(--color-heading-on-dark)] md:text-[3.4rem] lg:text-[3.75rem]">
            {block.content.heading}
          </h2>
          <p className="md:text-xlleading-[1.5] font-(family-name:--font-body) font-normal tracking-normal text-[var(--color-body-on-dark)]">
            {block.content.subheading}
          </p>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-2">
          {/* Left List */}
          <div className="space-y-6">
            {block.content.lists?.map((item, idx) => (
              <div key={idx} className="flex gap-4">
                <div className="mt-1 shrink-0">
                  <ImageWithFallback
                    src={item.icon}
                    alt=""
                    width={24}
                    height={24}
                    className="size-6"
                    fallbackSrc="/images/fallback.png"
                  />
                </div>
                <div>
                  <h3 className="mb-1 font-(family-name:--font-heading) text-lg font-semibold text-[var(--color-heading-on-dark)]">
                    {item.heading}
                  </h3>
                  <p className="font-(family-name:--font-body) text-sm leading-relaxed text-[var(--color-body-on-dark)]">
                    {item.body}
                  </p>
                </div>
              </div>
            ))}

            {/* CTA Button */}
            <div className="mt-8">
              <Button className="text-md w-full rounded-sm bg-[var(--color-cta-bg)] px-5 py-6 font-medium text-[var(--color-cta-text)] transition hover:bg-[var(--color-cta-hover)] sm:w-auto">
                {block.content.cta?.label}
              </Button>
            </div>
          </div>

          {/* Right Image */}
          <div className="relative h-64 overflow-hidden rounded-2xl sm:h-80 lg:h-[38rem]">
            <Image
              src={
                block.content.image ??
                "https://placehold.co/800x500/png?text=Add+Asset"
              }
              alt="Business professionals shaking hands in modern office"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
