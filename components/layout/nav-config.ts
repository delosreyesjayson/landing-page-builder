import {
  LayoutDashboard,
  Users,
  ClipboardList,
  ShieldCheck,
  Banknote,
  TrendingUp,
  BarChart3,
  Search,
  BookOpen,
  Calendar,
  ScrollText,
  Calculator,
  Settings,
  Image,
  Type,
  ImageMinus,
  SquareMinus,
  Minus,
  UnfoldVertical,
  Newspaper,
  Blocks,
  Images,
  LineSquiggle,
  Tag,
  ShieldQuestionMark,
} from "lucide-react"

export interface NavItem {
  id?: number
  label: string
  type: string
  new?: boolean
  disabled: boolean
  icon: React.ComponentType<{ className?: string }>
  //   children?: { href: string; label: string }[]
}

export interface NavGroup {
  label?: string
  items: NavItem[]
}

export const navGroups: NavGroup[] = [
  {
    label: "STRUCTURAL",
    items: [
      {
        id: 1,
        label: "Navbar",
        type: "navbar",
        icon: ImageMinus,
        disabled: false,
        new: true,
      },
      {
        id: 2,
        label: "Header",
        type: "header",
        icon: ImageMinus,
        disabled: false,
      },
      {
        id: 3,
        label: "Footer",
        type: "footer",
        icon: ImageMinus,
        disabled: false,
      },
    ],
  },
  {
    label: "HERO",
    items: [
      {
        label: "Hero + Video",
        type: "hero",
        icon: Blocks,
        disabled: false,
        new: true,
      },
      {
        label: "Split with form",
        type: "hero_split_with_form",
        icon: Blocks,
        disabled: false,
      },
      {
        label: "Centered with image",
        type: "hero_centered_with_image",
        icon: Blocks,
        disabled: false,
      },
      {
        label: "Email capture",
        type: "email_capture",
        icon: Blocks,
        disabled: false,
      },
    ],
  },
  {
    label: "CONTENT",
    items: [
      {
        label: "Intro section",
        type: "intro",
        icon: Newspaper,
        disabled: false,
      },
      {
        label: "Feature grid",
        type: "feature_grid",
        icon: Newspaper,
        disabled: false,
      },
      {
        label: "Alternating image-text section",
        type: "alternating_image",
        icon: Newspaper,
        disabled: false,
      },
      {
        label: "Audience tabs",
        type: "audience_tab",
        icon: Newspaper,
        disabled: false,
      },
      {
        label: "Symptom checklist",
        type: "symptom_checklist",
        icon: Newspaper,
        disabled: false,
      },
      { label: "Logo bar", type: "logo_bar", icon: Newspaper, disabled: false },
    ],
  },
  {
    label: "SOCIAL PROOF",
    items: [
      {
        label: "Testimonials",
        type: "testimonials",
        icon: Newspaper,
        disabled: false,
      },
      {
        label: "Stats / counter",
        type: "stats_counter",
        icon: Newspaper,
        disabled: false,
      },
    ],
  },
  {
    label: "CONVERSION / UTILITY",
    items: [
      { label: "FAQ", type: "faq", icon: ShieldQuestionMark, disabled: false },
      {
        label: "Lead form",
        type: "lead_form",
        icon: Newspaper,
        disabled: false,
      },
    ],
  },
]
