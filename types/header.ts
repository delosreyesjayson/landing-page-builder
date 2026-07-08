// types/header.ts
export type AnchorTarget = string // must match block.anchorId

export interface NavLink {
  id: string
  label: string
  target: AnchorTarget
}

export interface CTAButton {
  label: string
  target: AnchorTarget
}

export interface HeaderBlockData {
  logoText: string
  navLinks: NavLink[]
  cta?: CTAButton
  sticky?: boolean
}
