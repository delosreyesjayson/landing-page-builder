// components/blocks/BlockRenderer.tsx
import { HeaderForm } from "./HeaderForm"
import { Block } from "@/types/block"
import { HeroCenteredWithImageForm } from "./HeroCenteredWithImageForm"
import { FooterForm } from "./FooterForm"
import LeadForm from "./LeadForm"
import { EmailCaptureForm } from "./EmailCaptureForm"
import { IntroForm } from "./IntroForm"
import { FeatureGridForm } from "./FeatureGridForm"
import { AlternatingImageForm } from "./AlternatingImageForm"
import { AudienceTabForm } from "./AudienceTabForm"
import { SymptomChecklistForm } from "./SymptomChecklistForm"
import { LogobarForm } from "./LogobarForm"
import { TestimonialsForm } from "./TestimonialsForm"
import { StatsCounterForm } from "./StatsCounterForm"
import { FAQForm } from "./FAQForm"
import { HeroSplitWithForms } from "./HeroSplitWithForm"
import { HeroWithVideoForms } from "./HeroWithVideoForm"
import { NavbarForm } from "./NavbarForm"

interface RightSidebarProps {
  selectedBlock: Block
}

export function FormRenderer({ selectedBlock }: RightSidebarProps) {
  switch (selectedBlock.block_type) {
    case "header":
      return <HeaderForm />

    case "hero_centered_with_image":
      return <HeroCenteredWithImageForm />
    case "footer":
      return <FooterForm />
    case "lead_form":
      return <LeadForm />
    case "email_capture":
      return <EmailCaptureForm />
    case "intro":
      return <IntroForm />
    case "feature_grid":
      return <FeatureGridForm />
    case "alternating_image":
      return <AlternatingImageForm />
    case "audience_tab":
      return <AudienceTabForm />
    case "symptom_checklist":
      return <SymptomChecklistForm />
    case "logo_bar":
      return <LogobarForm />
    case "testimonials":
      return <TestimonialsForm />
    case "stats_counter":
      return <StatsCounterForm />
    case "faq":
      return <FAQForm />
    case "hero_split_with_form":
      return <HeroSplitWithForms />
    case "hero":
      return <HeroWithVideoForms />
    case "navbar":
      return <NavbarForm />

    default:
      return null
  }
}
