"use client"

import { FeatureGridBlock as FeatureGridBlockType } from "@/types/block"
import Image from "next/image"

export function FeatureGridBlock({ block }: { block: FeatureGridBlockType }) {
  return (
    <section className="bg-[var(--color-section-surface)]">
      <div
        className="container mx-auto px-4 pt-20 pb-20 md:px-6 md:pt-32 lg:px-8"
        id={block.content.id}
      >
        {/* Eyebrow badge */}
        <span className="mb-6 inline-block rounded-full border border-[var(--color-cta-bg)] px-4 py-1 text-xs text-[var(--color-cta-bg)]">
          {block.content.eyebrowLabel}
        </span>

        {/* Heading */}
        <h2 className="mb-6 max-w-[76%] font-(family-name:--font-heading) text-[2.1rem] leading-[1.147] tracking-[0] text-[var(--color-text-on-surface)] md:text-[3.4rem] lg:text-[3.75rem]">
          {block.content.headline}
        </h2>

        {/* Body */}
        <div className="mb-12 w-full max-w-[66%] font-(family-name:--font-body) tracking-normal text-[var(--color-body-on-surface)] md:text-xl">
          {block.content.body}
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 md:grid-cols-4">
          {block.content.lists?.map((item, i) => (
            <div
              key={i}
              className="border-0 border-[var(--color-body-on-surface)] pl-0 md:border-l md:pl-6 lg:pl-6"
            >
              {/* <div
                className="mb-4 size-10 h-10 w-10 shrink-0"
                style={{
                  backgroundColor: "var(--color-body-on-surface)",
                  maskImage: `url(${item.icon})`,
                  maskSize: "contain",
                  maskRepeat: "no-repeat",
                  WebkitMaskImage: `url(${item.icon})`,
                  WebkitMaskSize: "contain",
                  WebkitMaskRepeat: "no-repeat",
                }}
              /> */}
              <Image
                src={item.icon}
                alt=""
                width={40}
                height={40}
                className="mb-4 size-10 shrink-0 text-[var(--color-heading-on-dark)]"
              />
              <h3 className="mb-2 font-(family-name:--font-heading) text-[1.4rem] font-normal tracking-tighter text-[var(--color-text-on-surface)]">
                {item.heading}
              </h3>
              <p className="font-(family-name:--font-body) text-sm leading-relaxed text-[var(--color-body-on-surface)]">
                {item.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
