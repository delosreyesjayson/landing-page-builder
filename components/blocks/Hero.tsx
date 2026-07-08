"use client"

import Link from "next/link"
import { ArrowRight, Play } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Hero as HeroType } from "@/types/block"
import Image from "next/image"

export function Hero({ block }: { block: HeroType }) {
  return (
    <section className="flex max-h-[1200px] min-h-[600px] w-full items-center justify-between bg-[var(--color-section-bg-dark)] py-14 lg:h-svh">
      <div className="flex flex-col gap-5 px-[11.5%] lg:w-[45%] lg:pr-0">
        <p className="font-light text-[var(--color-body-on-dark)] uppercase">
          {block.content.headline}
        </p>
        <h1 className="font-(family-name:--font-heading) text-[2.1rem] leading-[1.147] tracking-[0] text-[var(--color-heading-on-dark)] md:text-[3.4rem] lg:text-[3.75rem]">
          {block.content.mainTitle}
        </h1>
        {/* <p className="my-8 text-[var(--color-body-on-dark)] text-[.8rem]">
          {block.content.description}
        </p> */}
        <div className="my-6 font-(family-name:--font-body) text-[var(--color-body-on-dark)] md:text-xl">
          {block.content.description}
        </div>
        <div className="flex flex-col gap-4 font-medium md:flex-row">
          {block.content.cta?.map((item, i) =>
            item.input === "Primary" ? (
              <Link key={i} href={item.url ?? "#"}>
                <button className="rounded-md bg-[var(--color-cta-bg)] px-6 py-3 font-medium text-[var(--color-cta-text)] transition hover:bg-[var(--color-cta-hover)] sm:w-auto">
                  {item.label}
                </button>
              </Link>
            ) : (
              <Link key={i} href={item.url ?? "#"}>
                <button className="rounded-md border border-[var(--color-cta-bg)] bg-transparent px-6 py-3 font-medium text-[var(--color-text-on-surface)] transition hover:bg-[var(--color-cta-bg)] hover:text-[var(--color-cta-text)] sm:w-auto">
                  {item.label}
                </button>
              </Link>
            )
          )}
          {/* <Button className="group/button inline-flex h-fit shrink-0 items-center justify-center gap-1 rounded-full border border-transparent bg-primary bg-clip-padding px-6 py-3 text-sm font-medium whitespace-nowrap text-primary-foreground transition-all outline-none select-none hover:bg-primary/80 focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50 in-data-[slot=button-group]:rounded-md has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4">
            Try it firsthand →
          </Button>
          <Button className="group/button inline-flex h-fit shrink-0 items-center justify-center gap-1.5 rounded-full border border-transparent bg-secondary bg-clip-padding px-6 py-3 text-sm font-medium whitespace-nowrap text-secondary-foreground transition-all outline-none select-none hover:bg-secondary/80 focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50 in-data-[slot=button-group]:rounded-md has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2 aria-expanded:bg-secondary aria-expanded:text-secondary-foreground aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4">
            Schedule a demo
          </Button> */}
        </div>
      </div>
      <div className="relative hidden h-[720px] w-[45%] overflow-hidden rounded-l-full lg:block">
        {block.content.video ? (
          <video
            src={block.content.video}
            className="h-full w-full rounded-tl-xl object-cover"
            autoPlay
            loop
          ></video>
        ) : (
          <Image
            src="https://placehold.co/1000x1000/png?text=Add+Asset"
            alt=""
            fill
            className="object-cover"
          />
        )}
      </div>
    </section>
  )
}
