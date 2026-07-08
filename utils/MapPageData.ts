// utils/mapPageData.ts
import { Block } from "@/types/block"

// ─── Types ────────────────────────────────────────────────────────────────────

export interface PageNode {
  id: string
  type: string
  props: Record<string, unknown>
  position?: number
  children: PageNode[]
}

export interface PageData {
  id: string
  title: string
  slug: string
  theme: any
  sheetId: string
  tree: PageNode
}

export type PageMap = Record<string, PageData>

// ─── Root section wrapper ─────────────────────────────────────────────────────
// Every page gets a Section root. Tweak props per-page if needed.

const ROOT_SECTION: Omit<PageNode, "children"> = {
  id: "root",
  type: "Section",
  props: { bg: "bg-slate-900" },
  // props: { bg: "bg-slate-900" },
}

// ─── Block → PageNode ─────────────────────────────────────────────────────────
// Converts a single DB block into a node the DynamicRenderer understands.

function blockToNode(block: Block): PageNode {
  return {
    id: block.id ?? "",
    type: block.block_type, // e.g. "header" | "hero" | "footer"
    props: block.content ?? {}, // your DB content field becomes props
    position: block.position, // your DB content field becomes props
    children: [], // flat blocks have no children
  }
}

// ─── Main mapper ──────────────────────────────────────────────────────────────

export function mapPageData(
  project_id: string,
  meta: { id: string; title: string; slug: string },
  theme: any,
  sheetId: string,
  blocks: Block[]
): PageMap {
  // const sorted = [...blocks].sort((a, b) => a.position - b.position)

  return {
    [project_id]: {
      id: meta.slug.toLowerCase(),
      title: meta.title,
      slug: meta.slug.toLowerCase(),
      theme: theme,
      sheetId: sheetId,
      tree: {
        ...ROOT_SECTION,
        children: blocks.map(blockToNode),
      },
    },
  }
}
