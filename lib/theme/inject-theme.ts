import { Theme } from "@/schemas/themeSchema"

export function injectThemeTokens(theme: Theme["theme"]) {
  const root = document.documentElement
  const { colors, typography } = theme

  // ── Raw theme tokens ───────────────────────────────────────────────────────
  root.style.setProperty("--theme-primary", colors.primary)
  root.style.setProperty("--theme-secondary", colors.secondary)
  root.style.setProperty("--theme-accent", colors.accent)
  root.style.setProperty("--theme-secondary-accent", colors.secondaryAccent)
  root.style.setProperty("--theme-bg-light", colors.bg_light)
  root.style.setProperty("--theme-surface", colors.surface)
  root.style.setProperty("--theme-text-primary", colors.textPrimary)
  root.style.setProperty("--theme-text-muted", colors.textMuted)
  root.style.setProperty("--theme-body-font", typography.bodyFont)
  root.style.setProperty("--theme-heading-font", typography.headingFont)

  // ── bg-dark activation ─────────────────────────────────────────────────────
  const hasBgDark = !!colors.bgDark && colors.bgDark !== "transparent"
  root.style.setProperty(
    "--theme-bg-dark",
    hasBgDark ? colors.bgDark : colors.bg_light
  )
  root.style.setProperty("--theme-has-bg-dark", hasBgDark ? "1" : "0")

  // ── Detect if bgDark is a dark color → flip text to light ─────────────────
  const isDark = hasBgDark && isColorDark(colors.bgDark)
  const isSurface = hasBgDark && isColorDark(colors.surface)

  const onDarkHeading = isDark ? "#ffffff" : colors.textPrimary
  const onDarkBody = isDark ? "#dadada" : colors.textPrimary
  const onDarkMuted = isDark ? "#9c9c9c" : colors.textMuted
  const onSurfacekMuted = isSurface ? "#9c9c9c" : colors.textMuted
  const onDarkSurface = isSurface ? "#ffffff" : colors.textPrimary
  const onDarkSurfaceBody = isSurface ? "#ffffff" : colors.textMuted

  // ── Semantic aliases ───────────────────────────────────────────────────────

  // CTA
  root.style.setProperty("--color-cta-bg", colors.primary)
  root.style.setProperty("--color-cta-text", colors.bg_light)
  root.style.setProperty(
    "--color-cta-hover",
    "color-mix(in srgb, var(--theme-primary) 85%, black)"
  )

  // Text
  root.style.setProperty("--color-heading", colors.textPrimary)
  root.style.setProperty("--color-body", colors.textPrimary)
  root.style.setProperty("--color-text-secondary", colors.textMuted)
  root.style.setProperty(
    "--color-text-secondary-accent",
    colors.secondaryAccent
  )

  // Links
  root.style.setProperty("--color-link", colors.secondary)
  root.style.setProperty("--color-link-hover", colors.primary)

  // Section backgrounds
  root.style.setProperty("--color-section-bg", colors.bg_light)
  root.style.setProperty(
    "--color-section-bg-dark",
    hasBgDark ? colors.bgDark : colors.bg_light
  )
  root.style.setProperty("--color-section-surface", colors.surface)

  // Nav
  root.style.setProperty("--color-nav-bg", "#ffffff")
  root.style.setProperty("--color-nav-bg-scrolled", colors.surface)
  root.style.setProperty("--color-nav-link", colors.textPrimary)
  root.style.setProperty("--color-nav-link-hover", colors.primary)
  root.style.setProperty("--color-nav-link-transparent", colors.bg_light)

  // On-dark overrides — auto-detected from bgDark luminance
  root.style.setProperty("--color-heading-on-dark", onDarkHeading)
  root.style.setProperty("--color-body-on-dark", onDarkBody)
  root.style.setProperty("--color-text-on-dark", onDarkBody)
  root.style.setProperty("--color-text-muted-on-dark", onDarkMuted)

  //surface
  root.style.setProperty("--color-text-muted-on-surface", onSurfacekMuted)
  root.style.setProperty("--color-text-on-surface", onDarkSurface)
  root.style.setProperty("--color-body-on-surface", onDarkSurfaceBody)

  // Typography
  root.style.setProperty(
    "--font-heading",
    `'${typography.headingFont}', sans-serif`
  )
  root.style.setProperty("--font-body", `'${typography.bodyFont}', sans-serif`)
}

// ── Utility: detect if a hex color is dark via luminance ──────────────────────
function isColorDark(hex: string): boolean {
  const clean = hex.replace("#", "")
  const r = parseInt(clean.substring(0, 2), 16)
  const g = parseInt(clean.substring(2, 4), 16)
  const b = parseInt(clean.substring(4, 6), 16)

  // Relative luminance (WCAG formula)
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255

  return luminance < 0.5 // below 50% = dark
}
