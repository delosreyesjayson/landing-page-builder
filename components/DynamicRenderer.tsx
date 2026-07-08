"use client"

import React, { createContext, useContext } from "react"
import { FooterBlock } from "./blocks/FooterBlock"
import { LeadBlock } from "./blocks/LeadBlock"
import { HeroBlock } from "./blocks/HeroCenteredWithImage"
import { HeaderBlock } from "./blocks/HeaderBlock"
import { EmailCaptureBlock } from "./blocks/EmailCapture"
import { IntroBlock } from "./blocks/IntroBlocks"
import { FeatureGridBlock } from "./blocks/FeatureGridBlock"
import { AlternatingImageBlock } from "./blocks/AlternatingImageBlock"
import { HeroSplitWithFormBlock } from "./blocks/HeroSplitWithFormBlock"
import { AudienceTabBlock } from "./blocks/AudienceTabBlock"
import { SymptomChecklistBlock } from "./blocks/SymptomChecklistBlock"
import { LogobarBlock } from "./blocks/LogoBar"
import { TestimonialsBlock } from "./blocks/TestimonialsBlock"
import { StatsCounterBlock } from "./blocks/StatsCounterBlock"
import { FAQBlock } from "./blocks/FAQBlock"
import { NavbarBlock } from "./blocks/NavbarBlock"
import { Hero } from "./blocks/Hero"

type DynamicProps = Record<string, unknown> & { children?: React.ReactNode }

// ─── Component Map ────────────────────────────────────────────────────────────
// Register all renderable components here. Add your own as needed.

const header = ({ id, logoText, navLinks, cta, sticky }: DynamicProps) => (
  <HeaderBlock
    block={{
      block_type: "header",
      content: {
        id: id as string,
        sticky: sticky as boolean,
        logoText: logoText as string,
        navLinks: navLinks as {
          label: string
          url: string
          target: "_self" | "_blank"
        }[],
        cta: cta as { label: string; type: "link" | "button"; url: string },
      },
    }}
  />
)

const email_capture = ({
  id,
  coverImage,
  headline,
  subheading,
  inputLabel,
  buttonLabel,
}: DynamicProps) => (
  <EmailCaptureBlock
    block={{
      block_type: "email_capture",
      content: {
        id: id as string,
        coverImage: (coverImage as string | undefined) ?? "",
        headline: headline as string | undefined,
        subheading: subheading as string | undefined,
        inputLabel: inputLabel as string | undefined,
        buttonLabel: buttonLabel as string | undefined,
      },
    }}
  />
)
const feature_grid = ({
  id,
  eyebrowLabel,
  headline,
  body,
  lists,
}: DynamicProps) => (
  <FeatureGridBlock
    block={{
      block_type: "feature_grid",
      content: {
        id: id as string,
        eyebrowLabel: (eyebrowLabel as string | undefined) ?? "",
        headline: headline as string | undefined,
        body: body as string | undefined,
        lists: lists as Array<{
          id: string
          icon: string
          heading: string
          body: string
        }>,
      },
    }}
  />
)
const intro = ({ id, eyebrowLabel, headline, body }: DynamicProps) => (
  <IntroBlock
    block={{
      block_type: "intro",
      content: {
        id: id as string,
        eyebrowLabel: eyebrowLabel as string | undefined,
        headline: headline as string | undefined,
        body: body as string | undefined,
      },
    }}
  />
)
const alternating_image = ({
  id,
  eyebrowLabel,
  headline,
  lists,
}: DynamicProps) => (
  <AlternatingImageBlock
    block={{
      block_type: "alternating_image",
      content: {
        id: id as string,
        eyebrowLabel: eyebrowLabel as string | undefined,
        headline: headline as string | undefined,
        lists:
          (lists as Array<{
            heading: string
            body: string
            image: string
            cta: { label: string; type: "link" | "button"; url: string }
          }>) ?? undefined,
      },
    }}
  />
)
const hero_centered_with_image = ({
  id,
  headline,
  subhead,
  center_image,
  left_image,
  right_image,
  cta,
}: DynamicProps) => (
  <HeroBlock
    block={{
      block_type: "hero_centered_with_image",
      content: {
        id: id as string,
        headline: headline as string | undefined,
        subhead: subhead as string | undefined,
        center_image: center_image as string | undefined,
        left_image: left_image as string | undefined,
        right_image: right_image as string | undefined,
        cta: cta as { label: string; type: "link" | "button"; url: string },
      },
    }}
  />
)
const hero_split_with_form = ({
  id,
  image,
  headline,
  subhead,
  cta,
  trustTick,
}: DynamicProps) => (
  <HeroSplitWithFormBlock
    block={{
      block_type: "hero_split_with_form",
      content: {
        id: id as string,
        image: image as string,
        headline: headline as string,
        subhead: subhead as string,
        cta: cta as Array<{
          label: string
          type: "link" | "button"
          url: string
        }>,
        trustTick: trustTick as Array<{ label: string }>,
      },
    }}
  />
)
const audience_tab = ({ id, heading, lists }: DynamicProps) => (
  <AudienceTabBlock
    block={{
      block_type: "audience_tab",
      content: {
        id: id as string,
        heading: heading as string,
        lists: lists as Array<{
          id: string
          label: string
          body: string
        }>,
      },
    }}
  />
)
const symptom_checklist = ({
  id,
  eyebrowLabel,
  heading,
  subheading,
  lists,
  cta,
}: DynamicProps) => (
  <SymptomChecklistBlock
    block={{
      block_type: "symptom_checklist",
      content: {
        id: id as string,
        eyebrowLabel: eyebrowLabel as string,
        heading: heading as string,
        subheading: subheading as string,
        lists: lists as Array<{
          id: string
          icon: string
          heading: string
          body: string
        }>,
        cta: cta as {
          label: string
          type: "link" | "button"
          url: string
        },
      },
    }}
  />
)
const logo_bar = ({ id, heading, lists }: DynamicProps) => (
  <LogobarBlock
    block={{
      block_type: "logo_bar",
      content: {
        id: id as string,
        heading: heading as string,
        lists: lists as Array<{
          id: string
          image: string
        }>,
      },
    }}
  />
)
const testimonials = ({ id, heading, lists }: DynamicProps) => (
  <TestimonialsBlock
    block={{
      block_type: "testimonials",
      content: {
        id: id as string,
        eyebrowLabel: heading as string,
        heading: heading as string,
        lists: lists as Array<{
          id: string
          quote: string
          name: string
          role: string
        }>,
      },
    }}
  />
)
const stats_counter = ({ id, heading, lists }: DynamicProps) => (
  <StatsCounterBlock
    block={{
      block_type: "stats_counter",
      content: {
        id: id as string,
        heading: heading as string,
        lists: lists as Array<{
          id: string
          data: string
          label: string
          description: string
        }>,
      },
    }}
  />
)
const faq = ({ id, heading, lists }: DynamicProps) => (
  <FAQBlock
    block={{
      block_type: "faq",
      content: {
        id: id as string,
        heading: heading as string,
        lists: lists as Array<{
          id: string
          question: string
          answer: string
        }>,
      },
    }}
  />
)
const navbar = ({ id, logoText, navLinks, cta }: DynamicProps) => (
  <NavbarBlock
    block={{
      block_type: "navbar",
      content: {
        id: id as string,
        logoText: logoText as string,
        navLinks: navLinks as Array<{
          label: string
          isMegamenu: boolean
          megamenu: [
            {
              label: string
              children: [
                {
                  icon: string
                  label: string
                  description: string
                  url: string
                  target: "_blank"
                },
              ]
            },
          ]
        }>,
        cta: cta as Array<{
          label: string
          variant: "default" | "outline"
          url: string
        }>,
      },
    }}
  />
)
const hero = ({ id, headline, mainTitle, description, cta }: DynamicProps) => (
  <Hero
    block={{
      block_type: "hero",
      content: {
        id: id as string,
        headline: headline as string,
        mainTitle: mainTitle as string,
        description: description as string,
        cta: cta as Array<{
          label: string
          type: "link" | "button"
          url: string
        }>,
      },
    }}
  />
)

const lead_form = ({
  id,
  headline,
  subhead,
  privacy,
  fields,
  cta,
}: DynamicProps) => (
  <LeadBlock
    block={{
      block_type: "lead_form",
      content: {
        id: id as string,
        headline: headline as string,
        subhead: subhead as string,
        privacy: privacy as string,
        fields: fields as {
          firstName: { show: boolean; value: string }
          lastName: { show: boolean; value: string }
          phone: { show: boolean; value: string }
          email: { show: boolean; value: string }
          state: { show: boolean; value: string }
          message: { show: boolean; value: string }
        },

        cta: cta as { label: string; type: "link" | "button"; url: string },
      },
    }}
  />
)
const footer = ({
  id,
  logo,
  copyright,
  policy,
  navLinks,
  socials,
}: DynamicProps) => (
  <FooterBlock
    block={{
      block_type: "footer",
      content: {
        id: id as string,
        logo: logo as string | undefined,
        copyright: copyright as string | undefined,
        policy: policy as { name: string; url: string },
        navLinks: navLinks as
          | { label: string; url: string; target: "_self" | "_blank" }[]
          | undefined,

        socials: socials as
          | { icon: string; url: string; target: "_self" | "_blank" }[]
          | undefined,
      },
    }}
  />
)

const Section = ({ children, style: styleProp }: DynamicProps) => (
  <section
    className="flex w-full flex-col overflow-y-auto bg-[var(--color-section-bg-dark)]"
    // className={cn(className as string, (bg as string) ?? "transparent")}
    style={{
      ...(styleProp as React.CSSProperties),
    }}
  >
    <div className="text-[var(--color-heading-on-dark)]">
      {/* <div style={{ maxWidth: maxWidth ?? "72rem", marginInline: "auto" }}> */}
      {children}
    </div>
  </section>
)

// ─── Component Map (add more here) ───────────────────────────────────────────
const COMPONENT_MAP: Record<string, React.ComponentType<DynamicProps>> = {
  header,
  hero_centered_with_image,
  lead_form,
  footer,
  Section,
  email_capture,
  intro,
  feature_grid,
  alternating_image,
  hero_split_with_form,
  audience_tab,
  symptom_checklist,
  logo_bar,
  testimonials,
  stats_counter,
  faq,
  navbar,
  hero,
}

// ─── Context (optional — lets nested renderers share config) ──────────────────
const RendererContext = createContext<{
  componentMap: Record<string, React.ComponentType<DynamicProps>>
}>({
  componentMap: COMPONENT_MAP,
})

type TreeNode = {
  id: string
  type?: string
  hidden?: boolean
  props?: Record<string, unknown>
  children?: TreeNode[]
}
interface DynamicRendererProps {
  node: TreeNode
  depth?: number
}

export function RendererProvider({
  componentMap,
  children,
}: {
  componentMap?: Record<string, React.ComponentType<DynamicProps>>
  children: React.ReactNode
}) {
  const parent = useContext(RendererContext)

  const merged = {
    componentMap: { ...parent.componentMap, ...(componentMap ?? {}) },
  }
  return (
    <RendererContext.Provider value={merged}>
      {children}
    </RendererContext.Provider>
  )
}

// ─── Core Renderer ────────────────────────────────────────────────────────────

/**
 * DynamicRenderer
 *
 * Recursively walks a JSON node tree and renders each node using
 * the registered component map.
 *
 * Node shape:
 * {
 *   id:       string          — unique identifier
 *   type:     string          — key in COMPONENT_MAP
 *   props:    object          — props passed to the component
 *   children: Node[]          — nested nodes (optional)
 *   hidden:   boolean         — skip rendering if true (optional)
 * }
 *
 * Usage:
 *   import DynamicRenderer from "@/components/DynamicRenderer";
 *   <DynamicRenderer node={pageTree} />
 *
 * With custom components:
 *   import { RendererProvider } from "@/components/DynamicRenderer";
 *   <RendererProvider componentMap={{ MyWidget }}>
 *     <DynamicRenderer node={pageTree} />
 *   </RendererProvider>
 */
export default function DynamicRenderer({
  node,
  depth = 0,
}: DynamicRendererProps) {
  const { componentMap } = useContext(RendererContext)
  if (!node || node.hidden) return null
  const Component = componentMap[node.type!]
  if (!Component) {
    if (process.env.NODE_ENV !== "production") {
      console.warn(`[DynamicRenderer] Unknown component type: "${node.type}"`)
    }
    return null
  }

  // ── Recursively render children ────────────────────────────────────────────
  const renderedChildren =
    Array.isArray(node.children) && node.children.length > 0
      ? node.children.map((child) => (
          <DynamicRenderer key={child.id} node={child} depth={depth + 1} />
        ))
      : null

  // ── Render ─────────────────────────────────────────────────────────────────
  return <Component {...(node.props ?? {})}>{renderedChildren}</Component>
}

// ─── Page Renderer (convenience wrapper for a full page tree) ─────────────────

/**
 * PageRenderer
 *
 * Renders an entire page from a top-level page object.
 *
 * Page shape:
 * {
 *   id:       string
 *   title:    string   — used as <title> if you pass it to metadata
 *   tree:     Node     — root node passed to DynamicRenderer
 * }
 */

export type PageNode = {
  id: string
  type?: string
  block_type?: string
  hidden?: boolean
  props?: Record<string, unknown>
  children?: PageNode[]
}

export type PageData = {
  id: string
  title?: string
  tree: PageNode
}
interface PageRendererProps {
  page: PageData
  componentMap?: Record<string, React.ComponentType<DynamicProps>>
}

export function PageRenderer({ page, componentMap = {} }: PageRendererProps) {
  if (!page?.tree) {
    return (
      <div style={{ padding: "4rem", textAlign: "center", color: "#999" }}>
        This page has no content yet.
      </div>
    )
  }

  return (
    <RendererProvider componentMap={componentMap}>
      <DynamicRenderer node={page.tree} />
    </RendererProvider>
  )
}
