"use client"

import { AlternatingImageBlock as AlternatingImageBlockType } from "@/types/block"
import {
  Card,
  CardAction,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../ui/card"
import Image from "next/image"

export function AlternatingImageBlock({
  block,
}: {
  block: AlternatingImageBlockType
}) {
  return (
    <section className="bg-[var(--color-section-bg-dark)] md:px-12 lg:px-24">
      <div
        className="container mx-auto px-4 pt-20 pb-20 md:px-6 md:pt-32 lg:px-8"
        id={block.content.id}
      >
        {/* Eyebrow badge */}
        <div className="mb-4 flex justify-center">
          <span className="mb-6 inline-block rounded-full border border-[var(--color-cta-bg)] px-4 py-1 font-(family-name:--font-body) text-xs text-[var(--color-cta-bg)]">
            {block.content.eyebrowLabel}
          </span>
        </div>

        {/* Heading */}
        <h2 className="mx-auto mb-16 max-w-[39.2rem] text-center font-(family-name:--font-heading) text-[2.1rem] leading-tight font-light text-[var(--color-heading-on-dark)] md:text-[2.4rem] lg:text-[3.75rem]">
          {block.content.headline}
        </h2>

        {/* Cards Grid */}
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {block.content.lists?.map((list, i) => (
            <Card className="relative mx-auto w-full max-w-sm pt-0" key={i}>
              {/* <div className="sm:min-h-[181px] md:min-h-[240px]"> */}
              <Image
                src={list.image as string}
                alt="Event cover"
                width={500}
                height={700}
                className="relative z-20 h-full max-h-[210px] object-cover md:h-[320px] md:max-h-[320px]"
              />
              {/* </div> */}
              <CardHeader>
                <CardTitle className="leading=[1.25] mb-3 text-center font-(family-name:--font-heading) text-[1.4rem] font-normal text-[var(--color-heading)]">
                  {list.heading}
                </CardTitle>
                <CardDescription className="text-center font-(family-name:--font-body) text-[14px] leading-relaxed text-[var(--color-body)]">
                  {list.body}
                </CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
