"use client"

import { HeroBlock as HeroBlockType } from "@/types/block"
import Link from "next/link"
import { Button } from "../ui/button"
import Image from "next/image"

export function HeroBlock({ block }: { block: HeroBlockType }) {
  const hasBgDark =
    typeof window !== "undefined" &&
    getComputedStyle(document.documentElement)
      .getPropertyValue("--theme-has-bg-dark")
      .trim() === "1"

  const bodyColor = hasBgDark
    ? "var(--color-body-on-dark)"
    : "var(--color-body)"

  return (
    <section className="flex flex-col bg-[var(--color-section-bg-dark)]">
      <div
        className="container mx-auto grid gap-4 px-4 pt-15 pb-20 md:px-12 md:py-20 lg:px-8"
        id={block.content.id}
      >
        <div className="flex flex-col gap-[3rem]">
          <div className="mx-auto grid gap-5 text-center">
            <div className="mx-auto w-full max-w-[91%] md:max-w-[50rem]">
              <h1 className="mb-4 font-(family-name:--font-heading) text-[2.1rem] leading-[1.147] tracking-[0] text-[var(--color-heading-on-dark)] md:text-[3.4rem] lg:text-[3.75rem]">
                {block.content.headline}
              </h1>
            </div>
            <div className="mx-auto w-full max-w-[32rem]">
              <div className="mb-6 font-(family-name:--font-body) leading-[1.5] font-normal tracking-normal text-[var(--color-body-on-dark)] md:text-xl">
                {block.content.subhead}
              </div>
            </div>
            {block.content.cta?.type === "button" ? (
              <Button className="hover:bg-[var(--color-cta-hover) mx-auto w-full rounded-md bg-[var(--color-cta-bg)] px-6 py-6 font-(family-name:--font-body) font-medium text-[var(--color-cta-text)] transition-colors md:w-40 lg:w-40">
                {block.content.cta.label}
              </Button>
            ) : (
              <Link
                href={block.content.cta?.url ?? "#"}
                className="font-(family-name:--font-body) text-[var(--color-link)] transition-colors hover:text-[var(--color-link-hover)]"
              >
                {block.content.cta?.label}
              </Link>
            )}
          </div>
          <div className="visula wrap flex w-full items-start justify-center">
            <div className="is-three mt-37px relative min-w-[79%] overflow-visible pt-[85%] md:min-w-[60%] md:pt-[54%]">
              <div className="absolute inset-0 max-h-[260px] min-w-full overflow-clip rounded-[1.5rem] md:max-h-[335px] lg:max-h-[543px]">
                <Image
                  src={
                    block.content.center_image ??
                    "https://placehold.co/600x400/png?text=Add+Asset"
                  }
                  fill
                  className="relative h-full w-full object-cover object-[100%_50%]"
                  alt=""
                />
              </div>
              <div className="absolute inset-[auto_-20%_18%_auto] right-[-14%] max-w-[181px] min-w-[30%] rounded-[1rem] pt-[45%] md:inset-[auto_-20%_18%_auto] md:bottom-[4%] lg:bottom-[18%]">
                <Image
                  src={
                    block.content.right_image ??
                    "https://placehold.co/600x400/png?text=Add+Asset"
                  }
                  fill
                  className="absolute inset-0 h-full w-full max-w-none object-fill"
                  alt=""
                />
              </div>
              <div className="absolute inset-[13%_auto_auto_-14%] min-w-[25%] overflow-clip rounded-[1rem] pt-[20%]">
                <Image
                  src={
                    block.content.left_image ??
                    "https://placehold.co/600x400/png?text=Add+Asset"
                  }
                  fill
                  className="absolute inset-0 h-full w-full max-w-none object-fill"
                  alt=""
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
