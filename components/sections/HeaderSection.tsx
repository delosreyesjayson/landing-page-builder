import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Settings,
  Save,
  Eye,
  Rocket,
  LogOut,
  Circle,
  CircleDotIcon,
  Paintbrush,
  Lock,
} from "lucide-react"
import { Avatar } from "@/components/ui/avatar"
import { cn } from "@/lib/utils"
import { Field, FieldLabel } from "@/components/ui/field"
import { Label } from "@/components/ui/label"
import { getAllProjects, ProjectWithDetails } from "@/queries/projectQueries"

type editingStatus = {
  isEditing?: boolean
  editedBy?: string
}

interface BlockContextType {
  projectName: string | null
  status: "draft" | "published" | "unpublished"
  editingStatus: editingStatus
  setProjectName: (type: string | null) => void
}

export async function HeaderSection() {
  const statusMap = {
    draft: "bg-yellow-100 text-yellow-700",
    published: "bg-green-100 text-green-700",
    unpublished: "bg-gray-100 text-gray-700",
  }

  const projects: ProjectWithDetails[] = await getAllProjects()

  async function handleLogout() {
    return false
    // await logout()
    // router.push("/login")
  }

  return <></>
}
