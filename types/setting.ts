export type BlockType = "header" | "footer" | "splitWithForm"

type HeaderProps = {
  logoText: string
  navLinks: {
    id: string
    label: string
    target: string
  }[]
  cta?: {
    label: string
    target: string
  }
  sticky?: boolean
}

export interface BaseSettings {
  id: string
  type: BlockType
}

export interface HeaderSettings extends BaseSettings {
  type: "header"
  content: HeaderProps
}

export interface FooterSettings extends BaseSettings {
  type: "footer"
  content: string
}

export type Setting = HeaderSettings | FooterSettings
