import Image from "next/image"
import { HeroSplitWithForm as HeroSplitWithFormBlockType } from "@/types/block"
import Link from "next/link"

export function HeroSplitWithFormBlock({
  block,
}: {
  block: HeroSplitWithFormBlockType
}) {
  return (
    <section className="bg-[var(--color-section-surface)]">
      <div
        className="container mx-auto grid grid-cols-1 items-center gap-10 px-4 pt-20 pb-20 md:px-6 md:pt-32 lg:grid-cols-2 lg:px-8"
        id={block.content.id}
      >
        {/* Left Content */}
        <div className="space-y-6">
          <h1 className="font-(family-name:--font-heading) text-[2.1rem] leading-[1.147] tracking-[0] text-[var(--color-text-on-surface)] md:text-[3.4rem] lg:text-[3.75rem]">
            {block.content.headline}
          </h1>

          <p className="max-w-xl font-(family-name:--font-body) text-[var(--color-body-on-surface)] md:text-xl">
            {block.content.subhead}
          </p>

          {/* Buttons */}
          <div className="flex flex-col gap-4 pt-2 font-(family-name:--font-body) sm:flex-row sm:flex-wrap sm:text-center">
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
          </div>

          {/* Trust ticks */}
          <div className="flex flex-wrap gap-6 pt-4">
            {block.content.trustTick?.map((item, i) => (
              <div className="flex items-center gap-2" key={i}>
                <svg
                  className="h-5 w-5 shrink-0 text-green-500"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M5 13l4 4L19 7"
                  />
                </svg>
                <div className="font-(family-name:--font-body) text-[var(--color-text-on-surface)]">
                  <span>{item.label}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Image */}
        <div className="relative">
          <div className="absolute -top-4 -right-4 z-0 hidden h-40 w-40 opacity-20 md:block" />

          <div className="relative z-10 h-64 overflow-hidden rounded-tl-[4rem] rounded-br-[4rem] shadow-xl sm:h-80 lg:h-full lg:min-h-[480px]">
            <Image
              src={
                block.content.image ??
                "https://placehold.co/1000x1500/png?text=Add+Asset"
              }
              alt="Business professional shaking hands"
              fill
              className="object-cover"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  )
}
