"use client"

import { FooterBlock as FooterBlockType } from "@/types/block"
import Image from "next/image"
import Link from "next/link"

export function FooterBlock({ block }: { block: FooterBlockType }) {
  return (
    <footer className="bg-[var(--color-section-bg-dark)]">
      <div
        className="container mx-auto px-6 py-20 md:px-12 lg:px-8"
        id={block.content.id}
      >
        {/* Top: Logo + Nav */}
        <div className="mb-8 flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          {/* Logo */}
          <span className="font-(family-name:--font-heading) text-2xl font-bold tracking-wider text-[var(--color-cta-text)]">
            <Image
              src={
                block.content.logo ??
                "https://placehold.co/800x500/png?text=Add+Asset"
              }
              alt=""
              width={150}
              height={50}
              sizes="100vw"
            />
          </span>

          {/* Nav links */}
          <nav className="flex flex-wrap gap-x-8 gap-y-3 text-sm">
            {block.content.navLinks?.map((nav, i) => (
              <Link
                key={i}
                href={nav.url ?? "#"}
                className="font-(family-name:--font-body) text-[var(--color-text-on-dark)] transition-colors hover:text-[var(--color-nav-link-hover)]"
              >
                {nav.label}
              </Link>
            ))}
          </nav>
        </div>

        <hr className="mb-6 border-[var(--color-cta-bg)]" />

        {/* Bottom: Copyright + Policy + Socials */}
        <div className="flex flex-col items-center gap-4 text-xs md:flex-row md:items-center md:justify-between">
          <p className="font-(family-name:--font-body) text-[var(--color-text-on-dark)]">
            {block.content.copyright}
          </p>

          {block.content.policy?.name && (
            <Link
              href={block.content.policy?.url ?? "#"}
              className="font-(family-name:--font-body) text-[var(--color-text-on-dark)] transition-colors hover:text-[var(--color-nav-link-hover)]"
            >
              {block.content.policy.name}
            </Link>
          )}

          {/* Socials */}
          {block.content.socials && block.content.socials.length > 0 && (
            <div className="flex gap-5">
              {block.content.socials.map((social, i) => (
                <a
                  key={i}
                  href={social.url ?? "#"}
                  className="flex h-6 items-center justify-center text-[var(--color-nav-link)] transition-colors hover:text-[var(--color-nav-link-hover)]"
                  aria-label={social.icon}
                >
                  <Image
                    src={
                      social.icon ??
                      "https://placehold.co/800x500/png?text=Add+Asset"
                    }
                    alt=""
                    width={24}
                    height={24}
                  />
                </a>
              ))}
            </div>
          )}
        </div>
      </div>
    </footer>
  )
}
