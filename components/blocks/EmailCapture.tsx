"use client"

import Image from "next/image"
import { Field, FieldLabel } from "../ui/field"
import { Input } from "../ui/input"
import { EmailCaptureBlock as EmailCaptureBlockType } from "@/types/block"

export function EmailCaptureBlock({ block }: { block: EmailCaptureBlockType }) {
  return (
    <section className="bg-[var(--color-section-bg-dark)]">
      <div
        className="container mx-auto grid grid-cols-12 px-4 pt-20 pb-20 md:px-12 md:pt-32 lg:px-8"
        id={block.content.id}
      >
        {/* Image + Text Panel */}
        <div className="relative order-last col-span-12 flex min-h-[280px] flex-col items-center justify-center lg:order-first lg:col-span-6 lg:min-h-0 lg:p-8 xl:p-16">
          <Image
            src={block.content.coverImage as string}
            alt=""
            fill
            priority
            className="object-cover object-center"
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
          <div className="relative z-10 px-4 py-10 text-center lg:py-12 xl:px-10 xl:py-16">
            <h1 className="mb-3 font-(family-name:--font-heading) text-[clamp(1.5rem,4vw,2.5rem)] leading-tight font-semibold tracking-tight text-[var(--color-cta-text)]">
              {block.content.headline}
            </h1>
            <p className="font-(family-name:--font-body) text-[var(--color-cta-text)] opacity-80">
              {block.content.subheading}
            </p>
          </div>
        </div>

        {/* Form Panel */}
        <div className="relative order-first col-span-12 flex flex-col justify-center bg-[var(--color-section-surface)] px-4 py-12 sm:px-8 sm:py-16 lg:order-last lg:col-span-6 lg:p-16">
          <div className="mx-auto w-full max-w-md">
            <form className="flex w-full flex-col gap-1">
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="input-email"
                  className="font-(family-name:--font-body) text-sm font-medium text-[var(--color-text-on-surface)]"
                >
                  {block.content.inputLabel} *
                </label>
                <Input
                  id="input-email"
                  type="email"
                  placeholder=""
                  className="border-[var(--color-cta-bg)] bg-[var(--color-section-bg)] text-[var(--color-heading)] placeholder:text-[var(--color-body)] focus-visible:ring-[var(--color-cta-bg)]"
                />
              </div>
              <button
                type="button"
                className="w-full rounded-md bg-[var(--color-cta-bg)] px-5 py-2.5 font-medium text-[var(--color-cta-text)] transition-colors hover:bg-[var(--color-cta-hover)]"
              >
                {block.content.buttonLabel}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
