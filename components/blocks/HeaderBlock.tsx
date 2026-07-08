"use client"
import { HeaderBlock as HeaderBlockType } from "@/types/block"
import { cn } from "@/lib/utils"
import Link from "next/link"
import { useState } from "react"
import { Menu, X } from "lucide-react"
import Image from "next/image"
import { Button } from "../ui/button"

export function HeaderBlock({ block }: { block: HeaderBlockType }) {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <header
      className={cn(
        "w-full px-4 py-5",
        block.content.sticky && "sticky top-0 z-50"
      )}
    >
      <nav
        className="items-center justify-center bg-[var(--color-nav-bg)] px-0 md:px-6 lg:px-8"
        id={block.content.id}
      >
        <div className="rounded-2xl bg-[var(--color-section-surface)] shadow-sm">
          {/* Top bar */}
          <div className="flex items-center justify-between px-5 py-3 md:px-8">
            {/* Left: Logo + Nav */}
            <div className="flex items-center gap-10">
              {/* Logo */}
              <div className="flex items-center gap-2">
                <span className="text-[var(--color-text-on-surface)]">
                  <Link
                    href="/"
                    onClick={(e) => {
                      e.preventDefault() // Prevent default link navigation
                      window.scrollTo({
                        top: 0,
                        left: 0,
                        behavior: "smooth", // Smooth scroll effect
                      })
                    }}
                  >
                    <Image
                      src={block.content.logoText as string}
                      alt=""
                      width={150}
                      height={50}
                      className="sm:w-[9rem]"
                    />
                  </Link>
                </span>
                {/* <span
                  className="text-xl font-semibold"
                  style={{
                    fontFamily: "var(--font-heading)",
                    color: "var(--color-cta-text)", // logo text sits on nav-bg (surface)
                  }}
                >
                  {block.content.logoText ?? "Add logo"}
                </span> */}
              </div>

              {/* Nav links — desktop */}
              <div className="hidden items-center gap-8 font-(family-name:--font-body) md:flex">
                {block.content.navLinks?.map((nav, i) => (
                  <Link
                    key={i}
                    href={nav.url ?? "#"}
                    className="text-sm text-[var(--color-nav-link)] transition-colors hover:text-[var(--color-nav-link-hover)]"
                    onClick={(e) => {
                      const href = nav.url ?? ""
                      if (href.startsWith("#")) {
                        e.preventDefault()
                        document
                          .querySelector(href)
                          ?.scrollIntoView({ behavior: "smooth" })
                      }
                    }}
                  >
                    {nav.label}
                  </Link>
                ))}
              </div>
            </div>

            {/* Right: CTA + hamburger */}
            <div className="flex items-center gap-3">
              {/* CTA — desktop */}
              <div className="hidden md:block">
                {block.content.cta ? (
                  <Link
                    href={block.content.cta.url ?? "#"}
                    onClick={(e) => {
                      const href = block.content.cta?.url ?? ""
                      if (href.startsWith("#")) {
                        e.preventDefault()
                        document
                          .querySelector(href)
                          ?.scrollIntoView({ behavior: "smooth" })
                      }
                    }}
                  >
                    <button className="rounded-lg bg-[var(--color-cta-bg)] px-7 py-2.5 text-sm font-medium whitespace-nowrap text-[var(--color-cta-text)] transition-colors hover:bg-[var(--color-cta-hover)]">
                      {block.content.cta.label}
                    </button>
                  </Link>
                ) : (
                  <span
                    className="rounded-lg border border-dashed px-7 py-2.5 text-sm opacity-40"
                    style={{
                      fontFamily: "var(--font-body)",
                      borderColor: "var(--color-nav-link)",
                      color: "var(--color-nav-link)",
                    }}
                  >
                    Add CTA
                  </span>
                )}
              </div>

              {/* Hamburger — mobile */}
              <Button
                variant="default"
                className="flex items-center justify-center rounded-lg p-2 transition-colors md:hidden"
                onClick={() => setMobileOpen((prev) => !prev)}
                aria-label="Toggle menu"
              >
                {mobileOpen ? <X size={20} /> : <Menu size={20} />}
              </Button>
            </div>
          </div>

          {/* Mobile drawer */}
          {mobileOpen && (
            <div
              className="flex flex-col gap-1 border-t px-6 pt-4 pb-5 md:hidden"
              style={{ borderColor: "var(--color-cta-bg)" }}
            >
              {block.content.navLinks?.map((nav, i) => (
                <Link
                  key={i}
                  href={nav.url ?? "#"}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-lg px-2 py-2.5 text-sm text-[var(--color-nav-link)] transition-colors"
                >
                  {nav.label}
                </Link>
              ))}

              {/* CTA in mobile drawer */}
              <div className="mt-3">
                {block.content.cta ? (
                  <Link href={"#"} onClick={() => setMobileOpen(false)}>
                    <Button className="w-full rounded-lg bg-[var(--color-cta-bg)] px-7 py-2.5 text-sm font-medium text-[var(--color-cta-text)] transition-colors hover:bg-[var(--color-cta-hover)] hover:text-[var(--color-text-secondary)]">
                      {block.content.cta.label}
                    </Button>
                  </Link>
                ) : (
                  ""
                )}
              </div>
            </div>
          )}
        </div>
      </nav>
    </header>
  )
}
