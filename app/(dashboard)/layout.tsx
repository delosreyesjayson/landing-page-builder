import { ProjectsDialogs } from "@/components/project/project-dialog"
import { ProjectProvider } from "@/components/project/project-provider"
// import { BlockProvider } from "@/context/BlockContext"
import { DEFAULT_THEME } from "@/schemas/themeSchema"

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <ProjectProvider initialTheme={DEFAULT_THEME["theme"]}>
      {/* <BlockProvider> */}
      <main className="flex h-screen min-h-0 flex-row overflow-hidden">
        {children}
      </main>
      <ProjectsDialogs />
      {/* </BlockProvider> */}
    </ProjectProvider>
  )
}
