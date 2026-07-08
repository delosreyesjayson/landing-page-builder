// import { HeaderSection } from "@/components/sections/HeaderSection"
// import prisma from "@/lib/prisma"
// import { getAllProjects, ProjectWithDetails } from "@/queries/projectQueries"

// export default function Home() {
//   return <HeaderSection />
// }
"use client"

import { useSession } from "next-auth/react"
import { redirect } from "next/navigation"

export default function Home() {
  redirect(`/login`)
}
