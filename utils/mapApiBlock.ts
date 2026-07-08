// utils/mapApiBlock.ts

import { Block } from "@/types/block"
import {
  headerContentSchema,
  footerContentSchema,
  splitWithFormContentSchema,
  heroContentSchema,
  leadFormContentSchema,
  EmailCaptureSchema,
  IntroSchema,
  FeatureGridSchema,
  AlternatingImageSchema,
  AudienceTabSchema,
  SymptomChecklistSchema,
  LogobarSchema,
  TestimonialsSchema,
  StatsCounterSchema,
  FAQSchema,
  HeroSplitWithFormSchema,
  HeroSchema,
  NavbarSchema,
} from "@/schemas/BlockSchemas"

type ApiBlock = {
  id: string
  block_type:
    | "header"
    | "hero_centered_with_image"
    | "footer"
    | "splitWithForm"
    | "email_capture"
    | "intro"
    | "feature_grid"
    | "alternating_image"
    | "audience_tab"
    | "symptom_checklist"
    | "logo_bar"
    | "testimonials"
    | "stats_counter"
    | "faq"
    | "lead_form"
    | "hero_split_with_form"
    | "hero"
    | "navbar"
  position: number
  content: unknown // treat as unknown — we'll validate it
}

export function mapApiBlock(raw: ApiBlock): Block | null {
  const base = { id: raw.id, position: raw.position }
  // console.log("Raw: ", raw)
  switch (raw.block_type) {
    case "header": {
      const result = headerContentSchema.safeParse(raw.content)
      if (!result.success) return null
      return { ...base, block_type: "header", content: result.data }
    }
    case "hero_centered_with_image": {
      const result = heroContentSchema.safeParse(raw.content)
      if (!result.success) return null
      return {
        ...base,
        block_type: "hero_centered_with_image",
        content: result.data,
      }
    }
    case "footer": {
      const result = footerContentSchema.safeParse(raw.content)
      if (!result.success) return null
      return { ...base, block_type: "footer", content: result.data }
    }
    case "splitWithForm": {
      const result = splitWithFormContentSchema.safeParse(raw.content)
      if (!result.success) return null
      return { ...base, block_type: "splitWithForm", content: result.data }
    }
    case "lead_form": {
      const result = leadFormContentSchema.safeParse(raw.content)
      if (!result.success) return null
      return { ...base, block_type: "lead_form", content: result.data }
    }
    case "email_capture": {
      const result = EmailCaptureSchema.safeParse(raw.content)
      if (!result.success) return null
      return { ...base, block_type: "email_capture", content: result.data }
    }
    case "intro": {
      const result = IntroSchema.safeParse(raw.content)
      if (!result.success) return null
      return { ...base, block_type: "intro", content: result.data }
    }
    case "feature_grid": {
      const result = FeatureGridSchema.safeParse(raw.content)
      if (!result.success) return null
      return { ...base, block_type: "feature_grid", content: result.data }
    }
    case "alternating_image": {
      const result = AlternatingImageSchema.safeParse(raw.content)
      console.log(result)
      if (!result.success) return null
      return { ...base, block_type: "alternating_image", content: result.data }
    }
    case "audience_tab": {
      const result = AudienceTabSchema.safeParse(raw.content)
      if (!result.success) return null
      return { ...base, block_type: "audience_tab", content: result.data }
    }
    case "symptom_checklist": {
      const result = SymptomChecklistSchema.safeParse(raw.content)
      if (!result.success) return null
      return { ...base, block_type: "symptom_checklist", content: result.data }
    }
    case "logo_bar": {
      const result = LogobarSchema.safeParse(raw.content)
      if (!result.success) return null
      return { ...base, block_type: "logo_bar", content: result.data }
    }
    case "testimonials": {
      const result = TestimonialsSchema.safeParse(raw.content)
      if (!result.success) return null
      return { ...base, block_type: "testimonials", content: result.data }
    }
    case "stats_counter": {
      const result = StatsCounterSchema.safeParse(raw.content)
      if (!result.success) return null
      return { ...base, block_type: "stats_counter", content: result.data }
    }
    case "faq": {
      const result = FAQSchema.safeParse(raw.content)
      if (!result.success) return null
      return { ...base, block_type: "faq", content: result.data }
    }
    case "hero_split_with_form": {
      const result = HeroSplitWithFormSchema.safeParse(raw.content)
      if (!result.success) return null
      return {
        ...base,
        block_type: "hero_split_with_form",
        content: result.data,
      }
    }
    case "hero": {
      const result = HeroSchema.safeParse(raw.content)
      if (!result.success) return null
      return {
        ...base,
        block_type: "hero",
        content: result.data,
      }
    }
    case "navbar": {
      const result = NavbarSchema.safeParse(raw.content)
      if (!result.success) return null
      return {
        ...base,
        block_type: "navbar",
        content: result.data,
      }
    }
  }
}

export function mapApiBlocks(raw: ApiBlock[]): Block[] {
  return raw.flatMap((b) => {
    const mapped = mapApiBlock(b)
    if (!mapped) {
      console.warn(
        `Block ${b.id} (${b.block_type}) failed schema validation — skipped`
      )
    }
    return mapped ?? []
  })
}
