import BuilderCanvas from "@/components/BuilderCanvas"
import { LockGate } from "@/components/LockGate"

export default function BuilderPage() {
  return (
    <LockGate>
      <BuilderCanvas />
    </LockGate>
  )
}
