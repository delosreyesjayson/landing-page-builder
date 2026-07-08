import { Header } from "@/components/layout/header"
import { Suspense } from "react"

export default function BuilderLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <>
      {/* <Suspense
        fallback={
          <div className="flex h-screen items-center justify-center">
            Loading...
          </div>
        }
      > */}
      {/* <Header /> */}
      <main className="flex-1">{children}</main>
      {/* </Suspense> */}
    </>
  )
}
