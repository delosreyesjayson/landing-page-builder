import { z } from "zod"

// ---------------------------------------------------------------------------
// Shared primitives
// ---------------------------------------------------------------------------

const navLinkSchema = z.object({
  id: z.string().optional(),
  label: z.string("Must be a valid Icon"),
  url: z.string("Must be a valid URL"),
  target: z.enum(["_self", "_blank"]).optional().default("_self"),
})

export const megamenuSchema = z.object({
  id: z.string().optional(),
  icon: z.string().optional(),
  label: z.string().min(1, "Label is required"),
  description: z.string().optional(),
  url: z.string().min(1, "Url is required"),
  target: z.enum(["_self", "_blank"]).optional().default("_self"),
})

export const NavbarLinkSchema = z
  .object({
    id: z.string().optional(),
    label: z.string().optional(),
    url: z.string().optional(),
    target: z.enum(["_self", "_blank"]).default("_self").optional(),
    isMegamenu: z.boolean(),
    column: z.enum(["1", "2"]).optional(),
    megamenu: z
      .array(
        z.object({
          label: z.string().optional(),
          children: z.array(megamenuSchema).optional(),
        })
      )
      .optional(),
  })
  .refine(
    (data) => {
      if (data.isMegamenu === true) {
        return data.megamenu !== undefined && data.megamenu !== null
      }
      return true
    },
    {
      message: "megamenu is required when isMegamenu is true",
      path: ["megamenu"], // attaches error to the megamenu field
    }
  )
  .refine(
    (data) => {
      if (data.isMegamenu === true) {
        return data.column !== undefined && data.column !== null
      }
      return true
    },
    {
      message: "column is required when isMegamenu is true",
      path: ["megamenu"], // attaches error to the megamenu field
    }
  )

const socialLinkSchema = z.object({
  icon: z.string().min(1, "Icon is required"),
  url: z.string("Must be a valid URL"),
  target: z.enum(["_self", "_blank"]).optional().default("_self"),
})

const ctaSchema = z.object({
  input: z.string().optional(),
  label: z.string().optional(),
  type: z.enum(["link", "button"]),
  url: z.string().optional(),
})

export const navbarCTASchema = z.object({
  variant: z
    .enum(["outline", "default", "ghost"])
    .default("default")
    .optional(),
  label: z.string().optional(),
  url: z.string().optional(),
})

const itemsSchema = z.object({
  id: z.string().optional(),
  image: z.string().optional(),
  heading: z.string().min(1, "Heading is required"),
  body: z.string(),
  cta: ctaSchema.optional(),
})
const listsSchema = z.object({
  id: z.string(),
  label: z.string(),
  body: z.string(),
})
const SymptomChecklistListsSchema = z.object({
  id: z.string(),
  icon: z.string(),
  heading: z.string(),
  body: z.string(),
})
const FeatureGridListsSchema = z.object({
  id: z.string(),
  icon: z.string(),
  heading: z.string(),
  body: z.string(),
})
const LogobarImagesSchema = z.object({
  id: z.string(),
  image: z.string(),
})
const TestimonialListsSchema = z.object({
  id: z.string(),
  quote: z.string(),
  name: z.string(),
  role: z.string(),
})
const StatsCounterListsSchema = z.object({
  id: z.string(),
  data: z.string(),
  label: z.string(),
  description: z.string(),
})
const FAQListsSchema = z.object({
  id: z.string(),
  question: z.string(),
  answer: z.string(),
})

// ---------------------------------------------------------------------------
// Per-block content schemas
// ---------------------------------------------------------------------------

export const headerContentSchema = z.object({
  id: z.string().optional(),
  logoText: z.string().optional(),
  // stick: z.boolean().optional(),
  navLinks: z.array(navLinkSchema).optional(),
  cta: ctaSchema.optional(),
  sticky: z.boolean().optional().default(false),
})
export const heroContentSchema = z.object({
  id: z.string().optional(),
  headline: z.string().optional(),
  subhead: z.string().optional(),
  center_image: z.string().optional(),
  left_image: z.string().optional(),
  right_image: z.string().optional(),
  cta: ctaSchema.optional(),
  // sticky: z.boolean().optional().default(false),
})

export const footerContentSchema = z.object({
  id: z.string().optional(),
  logo: z.string().optional(),
  copyright: z.string().optional(),
  policy: z.object({
    name: z.string(),
    url: z.string(),
  }),
  socials: z.array(socialLinkSchema).optional(),
  navLinks: z.array(navLinkSchema).optional(),
  cta: ctaSchema.optional(),
})

export const splitWithFormContentSchema = z.object({
  id: z.string().optional(),
  heading: z.string().min(1, "Heading is required"),
  subheading: z.string().optional(),
  formFields: z
    .array(
      z.object({
        name: z.string().min(1),
        label: z.string().min(1),
        type: z.enum(["text", "email", "tel", "textarea"]),
        required: z.boolean().optional().default(false),
        placeholder: z.string().optional(),
      })
    )
    .min(1, "At least one form field is required"),
  submitLabel: z.string().optional().default("Submit"),
  imageSrc: z.string().url("Must be a valid image URL").optional(),
  imageAlt: z.string().optional(),
})

export const leadFormContentSchema = z.object({
  id: z.string().optional(),
  headline: z.string(),
  subhead: z.string(),
  privacy: z.string(),
  fields: z.object({
    firstName: z.object({
      show: z.boolean(),
      value: z.string(),
    }),
    lastName: z.object({
      show: z.boolean(),
      value: z.string(),
    }),
    phone: z.object({
      show: z.boolean(),
      value: z.string(),
    }),
    email: z.object({
      show: z.boolean(),
      value: z.string(),
    }),
    state: z.object({
      show: z.boolean(),
      value: z.string(),
    }),
    message: z.object({
      show: z.boolean(),
      value: z.string(),
    }),
  }),
  cta: ctaSchema,
})
export const HeroSplitWithFormSchema = z.object({
  id: z.string().optional(),
  image: z.string(),
  headline: z.string(),
  subhead: z.string(),
  cta: z.array(ctaSchema),
  trustTick: z.array(
    z.object({
      label: z.string().optional(),
    })
  ),
})

export const EmailCaptureSchema = z.object({
  id: z.string().optional(),
  coverImage: z.string().optional(),
  headline: z.string().optional(),
  subheading: z.string().optional(),
  buttonLabel: z.string().optional(),
  inputLabel: z.string().optional(),
})

export const IntroSchema = z.object({
  id: z.string().optional(),
  eyebrowLabel: z.string().optional(),
  headline: z.string().optional(),
  body: z.string().optional(),
})
export const FeatureGridSchema = z.object({
  id: z.string().optional(),
  eyebrowLabel: z.string().optional(),
  headline: z.string().optional(),
  body: z.string().optional(),
  lists: z.array(FeatureGridListsSchema),
})
export const AlternatingImageSchema = z.object({
  id: z.string().optional(),
  eyebrowLabel: z.string().optional(),
  headline: z.string().optional(),
  lists: z.array(itemsSchema).optional(),
})
export const AudienceTabSchema = z.object({
  id: z.string().optional(),
  image: z.string().optional(),
  heading: z.string().optional(),
  lists: z.array(listsSchema).optional(),
})
export const SymptomChecklistSchema = z.object({
  id: z.string().optional(),
  image: z.string().optional(),
  eyebrowLabel: z.string().optional(),
  heading: z.string().optional(),
  subheading: z.string().optional(),
  lists: z.array(SymptomChecklistListsSchema).optional(),
  cta: ctaSchema,
})
export const LogobarSchema = z.object({
  id: z.string().optional(),
  heading: z.string().optional(),
  lists: z.array(LogobarImagesSchema).optional(),
})
export const TestimonialsSchema = z.object({
  id: z.string().optional(),
  eyebrowLabel: z.string().optional(),
  heading: z.string().optional(),
  lists: z.array(TestimonialListsSchema).optional(),
})
export const StatsCounterSchema = z.object({
  id: z.string().optional(),
  heading: z.string().optional(),
  lists: z.array(StatsCounterListsSchema).optional(),
})
export const FAQSchema = z.object({
  id: z.string().optional(),
  heading: z.string().optional(),
  lists: z.array(FAQListsSchema).optional(),
})
export const NavbarSchema = z.object({
  id: z.string().optional(),
  logoText: z.string().optional(),
  navLinks: z.array(NavbarLinkSchema).optional(),
  cta: z.array(navbarCTASchema).optional(),
  sticky: z.boolean().default(false).optional(),
})
export const HeroSchema = z.object({
  id: z.string().optional(),
  video: z.string().optional(),
  headline: z.string().optional(),
  mainTitle: z.string().optional(),
  description: z.string().optional(),
  cta: z.array(ctaSchema),
})

// ---------------------------------------------------------------------------
// Registry — maps BlockType to its content schema
// Add new block types here and nowhere else.
// ---------------------------------------------------------------------------

export const blockContentSchemas = {
  header: headerContentSchema,
  hero_centered_with_image: heroContentSchema,
  footer: footerContentSchema,
  splitWithForm: splitWithFormContentSchema,
  email_capture: EmailCaptureSchema,
  intro: IntroSchema,
  feature_grid: FeatureGridSchema,
  alternating_image: AlternatingImageSchema,
  audience_tab: AudienceTabSchema,
  symptom_checklist: SymptomChecklistSchema,
  logo_bar: LogobarSchema,
  testimonials: TestimonialsSchema,
  stats_counter: StatsCounterSchema,
  faq: FAQSchema,
  lead_form: leadFormContentSchema,
  hero_split_with_form: HeroSplitWithFormSchema,
  navbar: NavbarSchema,
  hero: HeroSchema,
} as const

export type BlockType = keyof typeof blockContentSchemas

export type NavbarLink = z.infer<typeof NavbarLinkSchema>
export type MegaMenuSection = NonNullable<NavbarLink["megamenu"]>[number]
export type MegaMenuItem = z.infer<typeof megamenuSchema>
export type NavbarCTA = z.infer<typeof navbarCTASchema>

// ---------------------------------------------------------------------------
// Inferred TypeScript types from schemas (replaces hand-written types)
// ---------------------------------------------------------------------------

export type HeaderContent = z.infer<typeof headerContentSchema>
export type HeroContent = z.infer<typeof heroContentSchema>
export type FooterContent = z.infer<typeof footerContentSchema>
export type SplitWithFormContent = z.infer<typeof splitWithFormContentSchema>
export type LeadFormContent = z.infer<typeof leadFormContentSchema>
export type EmailCapture = z.infer<typeof EmailCaptureSchema>
export type Intro = z.infer<typeof IntroSchema>
export type FeatureGrid = z.infer<typeof FeatureGridSchema>
export type AlternatingImage = z.infer<typeof AlternatingImageSchema>
export type AudienceTab = z.infer<typeof AudienceTabSchema>
export type symptom_checklist = z.infer<typeof SymptomChecklistSchema>
export type logo_bar = z.infer<typeof LogobarSchema>
export type testimonials = z.infer<typeof TestimonialsSchema>
export type stats_counter = z.infer<typeof StatsCounterSchema>
export type faq = z.infer<typeof FAQSchema>
export type hero_split_with_form = z.infer<typeof HeroSplitWithFormSchema>
export type Navbar = z.infer<typeof NavbarSchema>
export type Hero = z.infer<typeof HeroSchema>

// Map from BlockType → its content type
export type BlockContentMap = {
  [K in BlockType]: z.infer<(typeof blockContentSchemas)[K]>
}
