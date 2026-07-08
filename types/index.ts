export type ProjectStatus = "DRAFT" | "PUBLISHED" | "UNPUBLISHED"

export interface ButtonProps {
  label?: string
  href?: string
  variant?: "primary" | "secondary" | "outline" | "ghost"
  size?: "sm" | "md" | "lg"
  className?: string
}

export type ThemeProps = {
  brand: {
    logoDark: string
    logoLight: string
  }
  colors: {
    accent: string
    bgDark: string
    primary: string
    surface: string
    bg_light: string
    secondary: string
    textMuted: string
    textPrimary: string
    secondaryAccent: string
  }
  typography: {
    bodyFont: string
    headingFont: string
  }
}

export type Theme = {
  name: string
  theme: ThemeProps
}
export interface PageNode {
  id: string
  block_type:
    | "header"
    | "footer"
    | "lead_form"
    | "hero_centered_with_image"
    | "Section"
  props: Record<string, unknown>
  position?: number
  children: PageNode[]
}
export interface PageData {
  id: string
  title: string
  slug: string
  theme: Theme
  sheetId: string
  tree: PageNode
}

export type Brand = {
  logoDark: string
  logoLight: string
}

export type Colors = {
  accent: string
  bgDark: string
  primary: string
  surface: string
  bg_light: string
  secondary: string
  textMuted: string
  textPrimary: string
  secondaryAccent: string
}

export type Typography = {
  bodyFont: string
  headingFont: string
}

export type Themes = {
  brand: Brand
  colors: Colors
  typography: Typography
}

export type ProjectUser = {
  id: string
  googleId: string
  email: string
  name: string
  avatar_url: string
  image: string | null
  createdAt: string
}

export type ProjectLock = {
  user: ProjectUser
} | null

export type Project = {
  id: string
  name: string
  status: ProjectStatus
  theme: Themes | null
  google_sheet_id: string | null
  deployment_url: string | null
  custom_domain: string | null
  createdById: string
  avatar_url: string | null
  createdAt: string
  updated_at: string
  last_published_at: string | null
  created_by: ProjectUser
  projectLock: ProjectLock
}
