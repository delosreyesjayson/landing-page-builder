"use client"

import React from "react"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../ui/accordion"
import { FAQBlock as FAQBlockType } from "@/types/block"

export function FAQBlock({ block }: { block: FAQBlockType }) {
  return (
    <section className="bg-[var(--color-section-surface)]">
      <div
        className="container mx-auto px-4 pt-20 pb-20 md:px-6 md:pt-32 lg:px-8"
        id={block.content.id}
      >
        <h1 className="mb-16 text-center font-(family-name:--font-heading) text-[2.1rem] leading-[1.147] tracking-[0] text-[var(--color-text-on-surface)] md:text-[3.4rem] lg:text-[3.75rem]">
          {block.content.heading}
        </h1>

        <div className="divide-y divide-[var(--color-text-on-surface)]">
          <Accordion className="w-full space-y-2" type="multiple">
            {block.content.lists?.map((faq, i) => (
              <AccordionItem
                key={i}
                value={i.toString()}
                className="border-b border-[var(--color-text-on-surface)] last:border-b-0"
              >
                <AccordionTrigger className="py-4 text-base font-semibold text-[var(--color-text-on-surface)] hover:no-underline">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="pb-5 text-sm leading-relaxed text-[var(--color-body-on-surface)]">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  )
}
