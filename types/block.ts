import type { BlockContentMap, BlockType } from "@/schemas/BlockSchemas"

// ---------------------------------------------------------------------------
// Block interfaces — content types are owned by the schema, not hand-written
// ---------------------------------------------------------------------------

export interface BaseBlock {
  id?: string
  block_type?: BlockType
  position?: number
}

export type Block = {
  [K in BlockType]: BaseBlock & {
    block_type: K
    content: BlockContentMap[K]
  }
}[BlockType]

// Convenience helpers
export type HeaderBlock = Extract<Block, { block_type: "header" }>
export type HeroBlock = Extract<
  Block,
  { block_type: "hero_centered_with_image" }
>
export type FooterBlock = Extract<Block, { block_type: "footer" }>
export type SplitWithFormBlock = Extract<Block, { block_type: "splitWithForm" }>
export type LeadFormBlock = Extract<Block, { block_type: "lead_form" }>
export type EmailCaptureBlock = Extract<Block, { block_type: "email_capture" }>
export type IntroBlock = Extract<Block, { block_type: "intro" }>
export type FeatureGridBlock = Extract<Block, { block_type: "feature_grid" }>
export type AlternatingImageBlock = Extract<
  Block,
  { block_type: "alternating_image" }
>
export type AudienceTabBlock = Extract<Block, { block_type: "audience_tab" }>
export type SymptomChecklistBlock = Extract<
  Block,
  { block_type: "symptom_checklist" }
>
export type LogobarBlock = Extract<Block, { block_type: "logo_bar" }>
export type TestimonialsBlock = Extract<Block, { block_type: "testimonials" }>
export type StatsCounterBlock = Extract<Block, { block_type: "stats_counter" }>
export type FAQBlock = Extract<Block, { block_type: "faq" }>
export type Navbar = Extract<Block, { block_type: "navbar" }>
export type Hero = Extract<Block, { block_type: "hero" }>
export type HeroSplitWithForm = Extract<
  Block,
  { block_type: "hero_split_with_form" }
>
