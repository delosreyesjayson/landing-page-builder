// app/builder/page.tsx
import { Suspense } from "react"
import Preview from "./Preview"

export default function PreviewPage() {
  return (
    <Suspense
      fallback={
        <div className="flex h-screen w-full items-center justify-center">
          Loading...
        </div>
      }
    >
      <Preview />
    </Suspense>
  )
}
