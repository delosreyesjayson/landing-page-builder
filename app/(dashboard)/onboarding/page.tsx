"use client"

import { ChevronRight, Lock, LogOut, Plus } from "lucide-react"
import { useSession } from "next-auth/react"
import { cn, titleCase } from "@/lib/utils"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Button } from "@/components/ui/button"
// import { Avatar } from "@base-ui/react"
import { AvatarImage } from "@/components/ui/avatar"
import { handleSignOut } from "@/lib/auth-actions"
import { redirect } from "next/navigation"
import { Badge } from "@/components/ui/badge"
import { useProjects } from "@/hooks/use-projects"
import { useProjectCTX } from "@/components/project/project-provider"
import { Project } from "@/types"
import { Spinner } from "@/components/ui/spinner"
import { motion, Variants } from "framer-motion"
import { Avatar } from "radix-ui"

type Status = "DRAFT" | "PUBLISHED" | "UNPUBLISHED"

const STATUS_STYLES: Record<Status, string> = {
  DRAFT: "bg-yellow-100 text-yellow-700",
  PUBLISHED: "bg-green-100 text-green-700",
  UNPUBLISHED: "bg-gray-100 text-gray-700",
}

// ✅ Type‑safe animation variants
const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.1,
    },
  },
}

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: [0.25, 0.1, 0.25, 1],
    },
  },
}

export default function OnboardingPage() {
  const { data: session } = useSession()
  const { setOpen } = useProjectCTX()
  const { data: projects, isFetching } = useProjects()

  if (isFetching)
    return (
      <div className="flex h-screen items-center justify-center">
        <Badge variant="outline">
          <Spinner data-icon="inline-start" />
          Processing
        </Badge>
      </div>
    )

  const onRedirect = (project: Project) => {
    redirect(`/builder/${project.id}`)
  }

  return (
    <>
      {/* Header Bar */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="flex w-full justify-end border-b bg-white px-3 py-2"
      >
        <div className="flex items-center gap-2">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <div className="flex flex-1 items-center gap-2">
                <Button variant="ghost" size="default">
                  <Avatar.Root>
                    <AvatarImage
                      className="h-7 w-7"
                      src="https://images.unsplash.com/photo-1543610892-0b1f7e6d8ac1?w=128&h=128&dpr=2&q=80"
                      width="48"
                      height="48"
                      alt={session?.user?.name || "User"}
                    />
                  </Avatar.Root>
                  <span className="hidden text-sm sm:inline">
                    {session?.user?.name}
                  </span>
                </Button>
              </div>
            </DropdownMenuTrigger>

            <DropdownMenuContent align="end" sideOffset={5} className="w-auto">
              <div className="px-2 py-1.5">
                <p className="text-sm font-medium">{session?.user?.email}</p>
                <p className="text-xs text-muted-foreground">Administrator</p>
              </div>
              <DropdownMenuSeparator />
              <DropdownMenuItem
                onClick={async () =>
                  await handleSignOut({ redirectTo: "/login" })
                }
              >
                <LogOut className="mr-2 h-4 w-4" />
                Sign out
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </motion.div>

      {/* Main Content */}
      <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-slate-50 to-blue-50 p-4 sm:p-6 dark:from-slate-900 dark:to-slate-800">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="w-full max-w-5xl"
        >
          {/* Header Section */}
          <motion.div variants={itemVariants} className="mb-10 text-center">
            <h1 className="mb-3 text-4xl font-bold text-slate-900 dark:text-white">
              Welcome Back, {session?.user?.name?.split(" ")[0]}
            </h1>
            <p className="text-lg text-slate-500 dark:text-slate-400">
              Select a project to continue working
            </p>
          </motion.div>

          {/* Project Grid */}
          <motion.div
            variants={containerVariants}
            className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
          >
            {projects &&
              projects.map((project: Project, i: number) => (
                <motion.div
                  key={i}
                  variants={itemVariants}
                  onClick={() => onRedirect(project)}
                  className={`group relative cursor-pointer rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl dark:border-slate-700 dark:bg-slate-800 ${project.projectLock ? "" : ""}`}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  {/* Status & Lock */}
                  <div className="mb-4 flex items-center justify-between">
                    {project.status && (
                      <Badge
                        className={cn(
                          "h-7",
                          STATUS_STYLES[project.status as Status]
                        )}
                      >
                        {project.status}
                      </Badge>
                    )}
                    {project.projectLock && (
                      <Lock className="h-4 w-4 text-red-400" />
                    )}
                  </div>

                  {/* Project Info */}
                  <h3 className="mb-2 text-xl font-semibold text-slate-800 transition-colors group-hover:text-slate-600 dark:text-white dark:group-hover:text-blue-400">
                    {titleCase(project.name)}
                  </h3>
                  <p className="mb-5 line-clamp-2 text-xs text-slate-500 dark:text-slate-400">
                    {project.deployment_url ?? ""}
                  </p>

                  {/* Hover Arrow */}
                  <div className="absolute right-4 bottom-4 translate-x-2 transform opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    <div className="rounded-full bg-blue-600 p-2 text-white shadow-lg">
                      <ChevronRight className="h-4 w-4" />
                    </div>
                  </div>
                </motion.div>
              ))}

            {/* Create New Project Card */}
            <motion.div
              variants={itemVariants}
              onClick={() => setOpen("add")}
              className="group flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-slate-300 p-6 text-center transition-all hover:border-blue-500 hover:bg-blue-50 dark:border-slate-700 dark:hover:bg-slate-800/50"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-slate-100 transition-transform group-hover:scale-110 dark:bg-slate-800">
                <Plus className="h-6 w-6 text-slate-400 group-hover:text-blue-600" />
              </div>
              <h3 className="font-medium text-slate-700 dark:text-slate-300">
                Create New Project
              </h3>
              <p className="mt-2 text-sm text-slate-400">
                Start working on something new
              </p>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </>
  )
}
