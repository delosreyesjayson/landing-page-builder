"use client"

import { useState } from "react"
import Link from "next/link"
import { cn } from "@/lib/utils"
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import {
  Menu,
  X,
  Zap,
  BarChart3,
  Shield,
  Layers,
  Building2,
  ShoppingCart,
  HeartPulse,
  GraduationCap,
  Landmark,
  Factory,
  Truck,
  Globe,
  BookOpen,
  FileText,
  Video,
  MessageSquare,
  Rss,
  Code2,
  Box,
  Cpu,
  Network,
  Database,
  GitBranch,
  Terminal,
  Bot,
  Cloud,
} from "lucide-react"
import { Navbar as NavbarType } from "@/types/block"
import Image from "next/image"
import { z } from "zod"
import { getIcon } from "@/lib/Icon"

// ─── Platform > Solutions ────────────────────────────────────────────────────
const solutions = [
  {
    icon: Zap,
    title: "Automation",
    description:
      "Streamline repetitive workflows and eliminate manual overhead.",
    href: "#",
  },
  {
    icon: BarChart3,
    title: "Analytics",
    description: "Surface real-time insights and model future outcomes.",
    href: "#",
  },
  {
    icon: Shield,
    title: "Security",
    description: "Protect data with enterprise-grade access controls.",
    href: "#",
  },
  {
    icon: Layers,
    title: "Integrations",
    description: "Connect every tool in your stack with one unified layer.",
    href: "#",
  },
]

// ─── Platform > By Use Case ──────────────────────────────────────────────────
const useCases = [
  { icon: Building2, label: "Enterprise", href: "#" },
  { icon: ShoppingCart, label: "E-Commerce", href: "#" },
  { icon: HeartPulse, label: "Healthcare", href: "#" },
  { icon: GraduationCap, label: "Education", href: "#" },
  { icon: Landmark, label: "Finance", href: "#" },
  { icon: Factory, label: "Manufacturing", href: "#" },
  { icon: Truck, label: "Logistics", href: "#" },
  { icon: Globe, label: "Government", href: "#" },
]

// ─── Resources ───────────────────────────────────────────────────────────────
const resources = [
  {
    icon: BookOpen,
    title: "Documentation",
    description: "Full API reference and getting-started guides.",
    href: "#",
  },
  {
    icon: FileText,
    title: "Whitepapers",
    description: "Deep dives into architecture and best practices.",
    href: "#",
  },
  {
    icon: Video,
    title: "Tutorials",
    description: "Step-by-step video walkthroughs for every feature.",
    href: "#",
  },
  {
    icon: MessageSquare,
    title: "Community",
    description: "Join thousands of builders in our Discord.",
    href: "#",
  },
  {
    icon: Rss,
    title: "Blog",
    description: "Product updates, case studies, and industry news.",
    href: "#",
  },
  {
    icon: Code2,
    title: "Open Source",
    description: "Explore our public repos and contribute code.",
    href: "#",
  },
  {
    icon: Box,
    title: "Sandbox",
    description: "Experiment live with no account required.",
    href: "#",
  },
  {
    icon: Cpu,
    title: "Model Library",
    description: "Browse pre-built AI models ready to deploy.",
    href: "#",
  },
  {
    icon: Network,
    title: "Architecture",
    description: "Diagrams and infrastructure planning resources.",
    href: "#",
  },
  {
    icon: Database,
    title: "Data Connectors",
    description: "Sync data from any source in minutes.",
    href: "#",
  },
  {
    icon: GitBranch,
    title: "Changelog",
    description: "Every release, annotated and searchable.",
    href: "#",
  },
  {
    icon: Terminal,
    title: "CLI Reference",
    description: "Full command listing with flags and examples.",
    href: "#",
  },
]

const NavbarLinkSchema = z.object({
  id: z.string().optional(),
  label: z.string(),
  url: z.url("Must be a valid URL").optional(),
  target: z.enum(["_self", "_blank"]).default("_self").optional(),
  isMegamenu: z.boolean().default(false),
  megamenu: z.object({
    label: z.string().optional(),
    children: z.array(
      z.object({
        id: z.string().optional(),
        icon: z.string().optional(),
        label: z.string().min(1, "Label is required"),
        description: z.string().optional(),
        url: z.string().min(1, "Url is required"),
        target: z.enum(["_self", "_blank"]).optional().default("_self"),
      })
    ),
  }),
})

// ─── Icon tile helper ─────────────────────────────────────────────────────────
function IconTile({
  icon: Icon,
  className,
}: {
  icon: React.ElementType
  className?: string
}) {
  return (
    <span
      className={cn(
        "flex shrink-0 items-center justify-center rounded-lg border border-border/60 bg-muted shadow-sm transition-colors group-hover:bg-primary/10",
        className
      )}
    >
      <Icon className="h-4 w-4 text-muted-foreground transition-colors group-hover:text-primary" />
    </span>
  )
}

// ─── Section label ────────────────────────────────────────────────────────────
function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <div className="text-xs tracking-widest text-[var(--color-text-muted-on-surface)]">
      {children}
    </div>
  )
}
function ListItem({
  menuIndex,
  navIndex,
  item,
}: React.ComponentPropsWithoutRef<"li"> & {
  menuIndex: number
  navIndex: number
  item: { label?: string; href?: string; description?: string; icon?: string }
}) {
  return (
    <>
      {navIndex === 0 ? (
        <NavigationMenuLink
          asChild
          className="flex flex-row items-center first:mt-4"
        >
          <Link href={item.href ?? ""} className="group">
            <div className="mr-4 rounded-lg bg-muted p-4 shadow-sm">
              {(() => {
                const Icon = getIcon(item.icon ?? "")
                return (
                  <Icon className="size-6 text-muted-foreground transition-colors group-hover:text-foreground" />
                )
              })()}
            </div>
            <div className="flex flex-col gap-1 text-sm">
              <div className="leading-none font-medium text-foreground">
                {item.label}
              </div>
              <div className="text-sm font-normal text-muted-foreground">
                {item.description}
              </div>
            </div>
          </Link>
        </NavigationMenuLink>
      ) : (
        <div className={cn("first:mt-4", menuIndex === 0 && "mt-4 gap-3")}>
          <NavigationMenuLink asChild className="flex flex-row items-center">
            <Link href={item.href ?? ""} className="group">
              <div className="mr-4 rounded-lg bg-muted p-2 shadow-sm">
                {(() => {
                  const Icon = getIcon(item.icon ?? "")
                  return (
                    <Icon className="size-4 text-muted-foreground transition-colors group-hover:text-foreground" />
                  )
                })()}
              </div>
              <div className="flex flex-col gap-1 text-sm">
                <div className="leading-none font-medium text-foreground">
                  {item.label}
                </div>
              </div>
            </Link>
          </NavigationMenuLink>
        </div>
      )}
    </>
  )
}

function TitleItem({
  label = "",
  href,
}: {
  label: string | undefined
  href?: string
}) {
  return (
    <div className="flex w-full max-w-md flex-col gap-6 py-2">
      <SectionLabel>{label}</SectionLabel>
    </div>
  )
}

// ─── Desktop nav ─────────────────────────────────────────────────────────────
function DesktopNav({ items }: { items: NavbarType["content"] }) {
  // const { theme } = useProjectCTX()
  return (
    <NavigationMenu>
      <NavigationMenuList className="gap-0">
        {/* Platform */}
        {items.navLinks &&
          items.navLinks.map((nav, i) => (
            <div key={i}>
              {nav.isMegamenu ? (
                <NavigationMenuItem>
                  <NavigationMenuTrigger className="bg-transparent text-sm font-medium text-[var(--color-text-on-surface)] hover:bg-transparent hover:text-foreground focus:bg-transparent data-[active]:bg-transparent data-[state=open]:bg-transparent">
                    {nav.label}
                  </NavigationMenuTrigger>
                  {nav.column === "2" ? (
                    <NavigationMenuContent className="min-w-[760px] p-4">
                      <div className="flex items-start justify-between">
                        {/* <div className="max-w-[760px] flex-1"></div> */}
                        {nav.megamenu &&
                          nav.megamenu.map((menu, navIndex) => (
                            <div
                              className="max-w-[760px] flex-1"
                              key={navIndex}
                            >
                              {/* <TitleItem label={menu.label} /> */}
                              {nav.megamenu && nav.megamenu.length > 1 ? (
                                <div>
                                  <SectionLabel>{menu.label}</SectionLabel>
                                </div>
                              ) : (
                                ""
                              )}

                              {/* <ul className="w-96"> */}
                              <div
                                className={cn(
                                  "grid grid-rows-1",
                                  navIndex === 0 && "gap-6"
                                )}
                              >
                                {menu.children &&
                                  menu.children.map((child, childIndex) => (
                                    <ListItem
                                      key={childIndex}
                                      navIndex={navIndex}
                                      menuIndex={childIndex}
                                      item={child}
                                    />
                                  ))}
                              </div>
                              {/* </ul> */}
                            </div>
                          ))}
                      </div>
                    </NavigationMenuContent>
                  ) : (
                    <NavigationMenuContent className="min-w-[820px] p-4">
                      {nav.megamenu &&
                        nav.megamenu.map((menu, navIndex) => (
                          <div
                            key={navIndex}
                            className="grid grid-cols-3 gap-6"
                          >
                            {/* <TitleItem label={menu.label} /> */}
                            {/* {nav.label ? (
                                <SectionLabel>{menu.label}</SectionLabel>
                              ) : (
                                ""
                              )} */}

                            {/* <ul className="w-96"> */}
                            {/* <div className="grid grid-rows-3"> */}
                            {/* <div
                                className={cn(
                                  "grid grid-rows-3",
                                  navIndex === 0 && "gap-6"
                                )}
                              > */}
                            {menu.children &&
                              menu.children.map((child, childIndex) => (
                                <NavigationMenuLink
                                  asChild
                                  className="flex flex-row items-center"
                                  key={childIndex}
                                >
                                  <Link href={child.url} className="group">
                                    <div className="mr-4 rounded-lg bg-muted p-4 shadow-sm">
                                      {/* <Cloud className="size-6" /> */}
                                      {(() => {
                                        const Icon = getIcon(child.icon ?? "")
                                        return (
                                          <Icon className="size-6 text-muted-foreground transition-colors group-hover:text-foreground" />
                                        )
                                      })()}
                                    </div>
                                    <div className="flex flex-col gap-1 text-sm">
                                      <div className="leading-none font-medium text-foreground">
                                        {child.label}
                                      </div>
                                      <div className="text-sm font-normal text-muted-foreground">
                                        {child.description}
                                      </div>
                                    </div>
                                  </Link>
                                </NavigationMenuLink>
                              ))}
                            {/* </div> */}
                            {/* </ul> */}
                          </div>
                        ))}
                    </NavigationMenuContent>
                  )}
                  {/* <NavigationMenuContent>
                    <div className="m-auto w-[800px] bg-[var(--color-section-surface)] p-4">
                      <div className="grid grid-cols-2 gap-8">
                        {nav.megamenu &&
                          nav.megamenu.map((menu, i) => (
                            <div key={i}>
                              {nav.megamenu && nav.megamenu.length > 1 ? (
                                <div>
                                  {i === 0 ? (
                                    <>
                                      {menu.label === "" ? (
                                        ""
                                      ) : (
                                        <SectionLabel>
                                          {menu.label}
                                        </SectionLabel>
                                      )}{" "}
                                      <ul className="grid w-[300px] grid-cols-1 gap-6">
                                        {menu.children &&
                                          menu.children.map((child, i) => (
                                            <li key={i}>
                                              <Link
                                                href={child.url}
                                                className="group flex items-center gap-3 rounded-lg p-2 transition-colors hover:bg-accent"
                                              >
                                                <Image
                                                  src={
                                                    child.icon ??
                                                    "https://placehold.co/1000x1000/png?text=Add+Asset"
                                                  }
                                                  alt=""
                                                  width={1000}
                                                  height={1000}
                                                  className="h-14 w-14 rounded-lg object-cover"
                                                />
                                                <div className="min-w-0">
                                                  <div className="text-xs font-medium text-gray-600">
                                                    {child.label}
                                                  </div>
                                                  <div className="mt-1 line-clamp-2 text-xs text-muted-foreground">
                                                    {child.description}
                                                  </div>
                                                </div>
                                              </Link>
                                            </li>
                                          ))}
                                      </ul>
                                    </>
                                  ) : (
                                    <>
                                      <SectionLabel>{menu.label}</SectionLabel>
                                      <ul className="space-y-0.5">
                                        {menu.children &&
                                          menu.children.map((child, i) => (
                                            <li key={i}>
                                              <Link
                                                href={child.url}
                                                className="group flex items-center gap-2.5 rounded-sm px-2 py-1.5 text-xs text-gray-600 transition-colors hover:bg-accent hover:text-foreground"
                                              >
                                                <Image
                                                  src={
                                                    child.icon ??
                                                    "https://placehold.co/1000x1000/png?text=Add+Asset"
                                                  }
                                                  alt=""
                                                  width={1000}
                                                  height={1000}
                                                  className="h-8 w-8 rounded-lg object-cover"
                                                />
                                                {child.label}
                                              </Link>
                                            </li>
                                          ))}
                                      </ul>
                                    </>
                                  )}
                                </div>
                              ) : (
                                <div className="m-auto w-[400px] md:w-[500px] lg:w-[640px]">
                                  <ul className="gap- grid grid-cols-1 md:grid-cols-3">
                                    {menu.children &&
                                      menu.children.map((child, i) => (
                                        <Link key={i} href="">
                                          <Item variant="default">
                                            <ItemMedia>
                                              <Image
                                                src={
                                                  child.icon ??
                                                  "https://placehold.co/1000x1000/png?text=Add+Asset"
                                                }
                                                alt=""
                                                width={1000}
                                                height={1000}
                                                className="h-14 w-14 rounded-lg object-cover"
                                              />
                                            </ItemMedia>
                                            <ItemContent>
                                              <ItemTitle>
                                                {child.label}
                                              </ItemTitle>
                                              <ItemDescription>
                                                {child.description}
                                              </ItemDescription>
                                            </ItemContent>
                                          </Item>
                                        </Link>
                                      ))}
                                  </ul>
                                </div>
                              )}
                            </div>
                          ))}
                      </div>
                    </div>
                  </NavigationMenuContent> */}
                </NavigationMenuItem>
              ) : (
                <NavigationMenuItem className="bg-[var(--color-section-surface)]">
                  {/* <NavigationMenuLink> */}
                  <Link
                    href={nav.url ?? ""}
                    className="inline-flex h-10 items-center justify-center rounded-md px-4 py-2 text-sm font-medium text-[var(--color-text-on-surface)] transition-colors hover:bg-accent hover:text-accent-foreground hover:text-foreground focus:bg-accent focus:text-accent-foreground focus:outline-none"
                  >
                    {nav.label}
                  </Link>
                  {/* </NavigationMenuLink> */}
                </NavigationMenuItem>
              )}
            </div>
          ))}

        {/* Developer */}
      </NavigationMenuList>
    </NavigationMenu>
  )
}

// ─── Mobile nav ───────────────────────────────────────────────────────────────
function MobileNav({
  block,
  open,
  onClose,
}: {
  block: NavbarType
  open: boolean
  onClose: () => void
}) {
  return (
    <div
      className={cn(
        "absolute inset-x-0 top-full z-50 h-screen overflow-y-auto bg-[var(--color-section-surface)] transition-all duration-300 ease-in-out lg:hidden",
        open
          ? "max-h-[calc(100vh-4rem)] border-t border-border opacity-100"
          : "pointer-events-none max-h-0 opacity-0"
      )}
    >
      <div className="flex h-full flex-col justify-between px-4 pt-4 pb-8">
        <div>
          <Accordion className="w-full" type="multiple">
            {block.content.navLinks?.map((nav, navIndex) => (
              <div key={navIndex}>
                {nav.isMegamenu && nav.megamenu ? (
                  <AccordionItem
                    value={`nav-${navIndex}`}
                    className="border-b border-dashed border-border/60"
                  >
                    <AccordionTrigger className="py-3 text-sm font-medium text-[var(--color-text-on-surface)] hover:no-underline">
                      {nav.label}
                    </AccordionTrigger>
                    <AccordionContent className="pb-2">
                      {nav.megamenu.map((menu, menuIndex) => (
                        <div key={menuIndex} className="pb-3">
                          <SectionLabel>{menu.label}</SectionLabel>
                          <ul className="space-y-1">
                            {menu.children?.map((child, childIndex) => (
                              <li key={childIndex}>
                                <Link
                                  href={child.url ?? "#"}
                                  target={child.target ?? "_self"}
                                  onClick={onClose}
                                  className="group flex items-center gap-3 rounded-lg px-2 py-2 text-sm text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
                                >
                                  <Image
                                    src={
                                      child.icon ??
                                      "https://placehold.co/400x400/png?text=No+Icon"
                                    }
                                    alt={child.label ?? ""}
                                    width={40}
                                    height={40}
                                    className="h-10 w-10 rounded-lg object-cover"
                                    unoptimized // remove if using your own domain
                                  />
                                  <div className="flex flex-col">
                                    <div className="font-medium text-[var(--color-text-on-surface)]">
                                      {child.label}
                                    </div>
                                    {child.description && (
                                      <div className="mt-1 line-clamp-2 text-xs leading-relaxed text-muted-foreground">
                                        {child.description}
                                      </div>
                                    )}
                                  </div>
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </AccordionContent>
                  </AccordionItem>
                ) : (
                  <div className="border-b border-dashed border-border/60 py-3">
                    <Link
                      href={nav.url ?? "#"}
                      target={nav.target ?? "_self"}
                      onClick={onClose}
                      className="block text-sm font-medium text-[var(--color-text-on-surface)]"
                    >
                      {nav.label}
                    </Link>
                  </div>
                )}
              </div>
            ))}
          </Accordion>
        </div>

        {/* CTA Buttons */}
        <div className="mt-6 flex flex-col space-y-3">
          {block.content.cta?.map((cta, ctaIndex) => (
            <Link
              key={ctaIndex}
              href={cta.url ?? "#"}
              target="_self"
              onClick={onClose}
              className="block"
            >
              <Button
                variant={
                  cta.variant as
                    | "default"
                    | "outline"
                    | "secondary"
                    | "ghost"
                    | "link"
                    | undefined
                }
                size="lg"
                className="w-full font-medium"
              >
                {cta.label}
              </Button>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}

// ─── Main component ───────────────────────────────────────────────────────────
export function NavbarBlock({ block }: { block: NavbarType }) {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <header className="relative w-full bg-[var(--color-section-surface)]">
      <div className="container mx-auto flex h-16 items-center justify-between px-8">
        {/* Logo */}
        <Link href="/" className="flex shrink-0 items-center gap-2.5">
          <Image
            src={
              block.content.logoText ??
              "https://placehold.co/1000x500/png?text=Add+Asset"
            }
            alt=""
            width={172}
            height={50}
            className="h-12 object-cover"
          />
          {/* <span className="text-md font-semibold tracking-tighter text-[var(--color-text-on-surface)]">
            Shadcnblocks.com
          </span> */}
        </Link>

        {/* Desktop nav */}
        <div className="hidden lg:flex lg:flex-1 lg:justify-center">
          <DesktopNav items={block.content} />
        </div>

        {/* Desktop CTA */}
        <div className="hidden items-center gap-2 lg:flex">
          {block.content.cta?.map((cta, i) => (
            <div key={i}>
              <Link href="#">
                {cta.variant !== "default" ? (
                  <Button
                    variant={cta.variant}
                    size="default"
                    className="group/button inline-flex h-9 shrink-0 items-center justify-center gap-1.5 rounded-md border border-transparent bg-clip-padding px-2.5 text-sm font-medium whitespace-nowrap text-[var(--color-text-on-surface)] transition-all outline-none select-none hover:bg-muted hover:text-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50 in-data-[slot=button-group]:rounded-md has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2 aria-expanded:bg-muted aria-expanded:text-foreground aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 dark:hover:bg-muted/50 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4"
                  >
                    {cta.label}
                  </Button>
                ) : (
                  <Button
                    size="default"
                    className="group/button inline-flex h-9 shrink-0 items-center justify-center gap-1.5 rounded-md border border-transparent bg-primary bg-clip-padding px-2.5 text-sm font-medium whitespace-nowrap text-[var(--color-text-on-surface)] text-primary-foreground transition-all outline-none select-none hover:bg-primary/80 focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50 in-data-[slot=button-group]:rounded-md has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4"
                  >
                    {cta.label}
                  </Button>
                )}
              </Link>
            </div>
          ))}
          {/* <Link href="#">
            <Button
              variant="ghost"
              size="default"
              className="group/button inline-flex h-9 shrink-0 items-center justify-center gap-1.5 rounded-md border border-transparent bg-clip-padding px-2.5 text-sm font-medium whitespace-nowrap text-[var(--color-text-on-surface)] transition-all outline-none select-none hover:bg-muted hover:text-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50 in-data-[slot=button-group]:rounded-md has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2 aria-expanded:bg-muted aria-expanded:text-foreground aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 dark:hover:bg-muted/50 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4"
            >
              Sign in
            </Button>
          </Link>
          <Link href="#">
            <Button
              size="default"
              className="group/button inline-flex h-9 shrink-0 items-center justify-center gap-1.5 rounded-md border border-transparent bg-primary bg-clip-padding px-2.5 text-sm font-medium whitespace-nowrap text-[var(--color-text-on-surface)] text-primary-foreground transition-all outline-none select-none hover:bg-primary/80 focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50 in-data-[slot=button-group]:rounded-md has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4"
            >
              Get Started
            </Button>
          </Link> */}
        </div>

        {/* Mobile toggle */}
        <button
          className="flex items-center justify-center rounded-md p-2 text-muted-foreground transition-colors hover:bg-accent hover:text-foreground lg:hidden"
          onClick={() => setMobileOpen((o) => !o)}
          aria-label="Toggle menu"
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? (
            <X className="h-5 w-5" />
          ) : (
            <Menu className="h-5 w-5" />
          )}
        </button>
      </div>

      {/* Mobile nav */}
      <MobileNav
        block={block}
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
      />
    </header>
  )
}
