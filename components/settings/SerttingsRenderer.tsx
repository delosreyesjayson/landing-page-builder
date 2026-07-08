// components/blocks/BlockRenderer.tsx
import { Setting } from "@/types/setting"
import { HeaderSettings } from "./HeaderSettings"

export function BlockRenderer({ setting }: { setting: Setting }) {
  switch (setting.type) {
    case "header":
      return <HeaderSettings setting={setting} />

    // case "footer":
    //   return <FooterBlock block={block} />

    // case "button":
    //   return <ButtonBlock block={block} />

    default:
      return null
  }
}
