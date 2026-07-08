// // components/blocks/BlockRenderer.tsx
// import { Block } from "@/types/block"
// import { HeaderBlock } from "./HeaderBlock"
// import { FooterBlock } from "./FooterBlock"

// export function BlockRenderer({ block }: { block: Block }) {
//   switch (block.block_type) {
//     case "header":
//       return <HeaderBlock block={block} />

//     case "footer":
//       return <FooterBlock block={block} />

//     // case "button":
//     //   return <ButtonBlock block={block} />

//     default:
//       return null
//   }
// }

import dynamic from "next/dynamic"
import { Block } from "@/types/block"
import { BlockType } from "@/schemas/BlockSchemas"

// ─── Block Registry ───────────────────────────────────────────────────────────
// Add new blocks here only — no need to touch BlockRenderer logic ever again.
// Dynamic imports keep the client bundle lean (each block is code-split).

const BLOCK_MAP: Partial<
  Record<BlockType, React.ComponentType<{ block: any }>>
> = {
  header: dynamic(() => import("./HeaderBlock").then((m) => m.HeaderBlock)),
  hero_centered_with_image: dynamic(() =>
    import("./HeroCenteredWithImage").then((m) => m.HeroBlock)
  ),
  footer: dynamic(() => import("./FooterBlock").then((m) => m.FooterBlock)),
  lead_form: dynamic(() => import("./LeadBlock").then((m) => m.LeadBlock)),
  email_capture: dynamic(() =>
    import("./EmailCapture").then((m) => m.EmailCaptureBlock)
  ),
  intro: dynamic(() => import("./IntroBlocks").then((m) => m.IntroBlock)),
  feature_grid: dynamic(() =>
    import("./FeatureGridBlock").then((m) => m.FeatureGridBlock)
  ),
  alternating_image: dynamic(() =>
    import("./AlternatingImageBlock").then((m) => m.AlternatingImageBlock)
  ),
  audience_tab: dynamic(() =>
    import("./AudienceTabBlock").then((m) => m.AudienceTabBlock)
  ),
  symptom_checklist: dynamic(() =>
    import("./SymptomChecklistBlock").then((m) => m.SymptomChecklistBlock)
  ),
  logo_bar: dynamic(() => import("./LogoBar").then((m) => m.LogobarBlock)),
  testimonials: dynamic(() =>
    import("./TestimonialsBlock").then((m) => m.TestimonialsBlock)
  ),
  stats_counter: dynamic(() =>
    import("./StatsCounterBlock").then((m) => m.StatsCounterBlock)
  ),
  faq: dynamic(() => import("./FAQBlock").then((m) => m.FAQBlock)),
  hero_split_with_form: dynamic(() =>
    import("./HeroSplitWithFormBlock").then((m) => m.HeroSplitWithFormBlock)
  ),
  navbar: dynamic(() => import("./NavbarBlock").then((m) => m.NavbarBlock)),
  hero: dynamic(() => import("./Hero").then((m) => m.Hero)),
  // Uncomment as you build them:
  // hero:       dynamic(() => import("./HeroBlock").then((m) => m.HeroBlock)),
  // cta:        dynamic(() => import("./CtaBlock").then((m) => m.CtaBlock)),
  // text:       dynamic(() => import("./TextBlock").then((m) => m.TextBlock)),
  // image:      dynamic(() => import("./ImageBlock").then((m) => m.ImageBlock)),
  // testimonial:dynamic(() => import("./TestimonialBlock").then((m) => m.TestimonialBlock)),
  // pricing:    dynamic(() => import("./PricingBlock").then((m) => m.PricingBlock)),
  // faq:        dynamic(() => import("./FaqBlock").then((m) => m.FaqBlock)),
  // button:     dynamic(() => import("./ButtonBlock").then((m) => m.ButtonBlock)),
}

// ─── Unknown block fallback (dev only) ───────────────────────────────────────

function UnknownBlock({ type }: { type: string }) {
  if (process.env.NODE_ENV === "production") return null
  return (
    <div className="my-2 rounded border border-dashed border-yellow-400 bg-yellow-50 px-4 py-3 text-sm text-yellow-800">
      <strong>BlockRenderer:</strong> No component registered for block type{" "}
      <code className="rounded bg-yellow-100 px-1">&quot;{type}&quot;</code>.
      Add it to <code className="rounded bg-yellow-100 px-1">BLOCK_MAP</code>.
    </div>
  )
}

// ─── Single block ─────────────────────────────────────────────────────────────

export function BlockRenderer({ block }: { block: Block }) {
  const Component = BLOCK_MAP[block.block_type as BlockType]

  if (!Component) {
    return <UnknownBlock type={block.block_type} />
  }

  return <Component block={block} />
}

// ─── Page-level renderer — renders an ordered list of blocks ─────────────────
// Usage: <PageBlockRenderer blocks={page.blocks} />

export function PageBlockRenderer({ blocks }: { blocks: Block[] }) {
  if (!blocks?.length) return null

  return (
    <>
      {blocks.map((block) => (
        <BlockRenderer key={block.id} block={block} />
      ))}
    </>
  )
}
