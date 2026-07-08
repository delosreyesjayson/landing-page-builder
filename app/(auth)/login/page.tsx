"use client"

import { signIn } from "next-auth/react"
import { useState } from "react"

export default function LoginPage() {
  const [isLoading, setIsLoading] = useState(false)

  const handleGoogleSignIn = async () => {
    setIsLoading(true)
    try {
      await signIn("google", { redirectTo: "/" })
    } catch (error) {
      console.error("Sign in error:", error)
      setIsLoading(false)
    }
  }

  return (
    <main className="flex h-screen w-screen overflow-hidden">
      <div className="grid h-full w-full grid-cols-1 lg:grid-cols-2">
        {/* Left Panel — Full Height */}
        <div className="relative flex flex-col justify-between overflow-hidden bg-[#0d1117] p-8 md:p-11">
          {/* Background decorative circles — z-index: 0 (behind content) */}
          <div className="absolute -top-20 -right-20 z-0 h-[320px] w-[320px] rounded-full bg-[#1a2744]"></div>
          <div className="absolute bottom-10 -left-10 z-0 h-[180px] w-[180px] rounded-full bg-[#0f1e38]"></div>

          {/* Logo — z-index: 1 (on top of shapes) */}
          <div className="relative z-10 flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#2d6ef7]">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="text-white"
              >
                <rect x="2" y="2" width="20" height="20" rx="2" ry="2" />
                <line x1="8" y1="12" x2="16" y2="12" />
                <line x1="12" y1="8" x2="12" y2="16" />
              </svg>
            </div>
            <span className="text-[15px] font-medium tracking-[-0.2px] text-white">
              Internal Landing Page Builder
            </span>
          </div>

          {/* Quote + Testimonial — z-index: 1 */}
          <div className="relative z-10">
            <blockquote className="mb-5 font-['DM_Serif_Display'] text-[clamp(18px,2.5vw,22px)] leading-[1.45] text-[#e2e8f0] italic">
              "Build landing pages that actually{" "}
              <span className="text-[#6b9fff] not-italic">convert</span> —
              without writing a single line of code."
            </blockquote>
          </div>

          {/* Feature List — z-index: 1 */}
          <div className="relative z-10 flex flex-col gap-2.5"></div>
        </div>

        {/* Right Panel — Full Height, Centered Content */}
        <div className="flex items-center justify-center bg-white p-8 md:p-11">
          <div className="w-full max-w-sm space-y-7">
            <div>
              <h2 className="mb-1.5 font-['DM_Serif_Display'] text-[clamp(22px,3vw,26px)] leading-tight font-normal text-gray-900">
                Welcome back
              </h2>
              <p className="text-[14px] font-light text-gray-600">
                Sign in to your workspace to continue
              </p>
            </div>

            {/* Divider */}
            <div className="flex items-center gap-3 text-[12px] text-gray-400">
              <div className="h-px flex-1 bg-gray-200" />
              or continue with
              <div className="h-px flex-1 bg-gray-200" />
            </div>

            {/* Google Sign-In Button */}
            {/* <form
              action={async () => {
                await signIn("google", { redirectTo: "/" })
              }}
            > */}
            <button
              onClick={handleGoogleSignIn}
              disabled={isLoading}
              className="flex w-full items-center justify-center gap-2.5 rounded-md border border-gray-300 bg-white px-4 py-2.5 text-[14px] font-normal text-gray-900 transition-colors hover:bg-gray-50 focus:ring-1 focus:ring-gray-300 focus:outline-none disabled:cursor-not-allowed disabled:opacity-70"
            >
              {isLoading ? (
                // Loader spinner
                <svg
                  className="h-5 w-5 animate-spin text-gray-700"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  ></circle>
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                  ></path>
                </svg>
              ) : (
                // Google Icon
                <svg
                  className="h-[18px] w-[18px] flex-shrink-0"
                  viewBox="0 0 18 18"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M17.64 9.205c0-.639-.057-1.252-.164-1.841H9v3.481h4.844a4.14 4.14 0 01-1.796 2.716v2.259h2.908c1.702-1.567 2.684-3.875 2.684-6.615z"
                    fill="#4285F4"
                  />
                  <path
                    d="M9 18c2.43 0 4.467-.806 5.956-2.18l-2.908-2.259c-.806.54-1.837.86-3.048.86-2.344 0-4.328-1.584-5.036-3.711H.957v2.332A8.997 8.997 0 009 18z"
                    fill="#34A853"
                  />
                  <path
                    d="M3.964 10.71A5.41 5.41 0 013.682 9c0-.593.102-1.17.282-1.71V4.958H.957A8.996 8.996 0 000 9c0 1.452.348 2.827.957 4.042l3.007-2.332z"
                    fill="#FBBC05"
                  />
                  <path
                    d="M9 3.58c1.321 0 2.508.454 3.44 1.345l2.582-2.58C13.463.891 11.426 0 9 0A8.997 8.997 0 00.957 4.958L3.964 7.29C4.672 5.163 6.656 3.58 9 3.58z"
                    fill="#EA4335"
                  />
                </svg>
              )}
              {isLoading ? "Signing in..." : "Continue with Google"}
            </button>
            {/* </form> */}

            {/* Terms */}
            <p className="text-center text-[11px] leading-relaxed text-gray-400">
              By signing in, you agree to our{" "}
              <a
                href="#"
                className="text-gray-600 underline hover:text-gray-900"
              >
                Terms of Service
              </a>{" "}
              and{" "}
              <a
                href="#"
                className="text-gray-600 underline hover:text-gray-900"
              >
                Privacy Policy
              </a>
              .
            </p>
          </div>
        </div>
      </div>
    </main>
  )
}
