"use client"

import { LeadFormBlock as LeadFormBlockType } from "@/types/block"
import { Button } from "../ui/button"
import { Label } from "../ui/label"

export function LeadBlock({ block }: { block: LeadFormBlockType }) {
  return (
    <section
      id={block.content.id}
      className="bg-[var(--color-section-surface)] px-6 pt-20 pb-20 md:px-12 md:pt-32 lg:px-0"
    >
      <div className="mx-auto max-w-[700px] space-y-5 rounded-xl px-6 py-20 shadow-lg sm:p-10 md:p-[2.9rem]">
        {/* Header */}
        <div className="mb-4 space-y-2 text-center">
          <h1 className="mb-4 font-(family-name:--font-heading) text-[2.1rem] leading-[1.147] tracking-[0] text-[var(--color-text-on-surface)] md:text-[3.4rem] lg:text-[3.75rem]">
            {block.content.headline}
          </h1>
          {/* <div className="font-(family-name:--font-heading) text-3xl text-4xl font-bold text-[var(--color-text-on-surface)]">
            {block.content.headline}
          </div> */}
          <div className="mx-auto w-full max-w-[500px]">
            <div className="mb-6 font-(family-name:--font-body) leading-[1.5] font-normal tracking-normal text-[var(--color-text-secondary-accent)] italic md:text-xl">
              {block.content.subhead}
            </div>
          </div>
          {/* <p className="mx-auto w-full max-w-[500px] text-center text-[1.125rem] text-[var(--color-text-secondary-accent)] italic">
            {block.content.subhead}
          </p> */}
        </div>

        {/* Form */}
        <form className="space-y-4">
          {/* First Name */}
          {block.content.fields.firstName.show && (
            <div className="space-y-1">
              <label className="font-(family-name:--font-body) text-sm font-medium text-[var(--color-text-on-surface)]">
                First Name
              </label>
              <input
                type="text"
                placeholder="Your first name"
                className="w-full rounded-[4px] border border-[var(--color-cta-bg)] bg-[var(--color-section-bg)] px-3 py-2 font-(family-name:--font-body) text-sm text-[var(--color-heading)] placeholder:text-[var(--color-body)] focus:ring-1 focus:ring-[var(--color-cta-bg)] focus:outline-none"
              />
            </div>
          )}

          {/* Last Name */}
          {block.content.fields.lastName.show && (
            <div className="space-y-1">
              <label className="font-(family-name:--font-body) text-sm font-medium text-[var(--color-text-on-surface)]">
                Last Name
              </label>
              <input
                type="text"
                placeholder="Your last name"
                className="w-full rounded-[4px] border border-[var(--color-cta-bg)] bg-[var(--color-section-bg)] px-3 py-2 font-(family-name:--font-body) text-sm text-[var(--color-heading)] placeholder:text-[var(--color-body)] focus:ring-1 focus:ring-[var(--color-cta-bg)] focus:outline-none"
              />
            </div>
          )}

          {/* Phone */}
          {block.content.fields.phone.show && (
            <div className="space-y-1">
              <label className="font-(family-name:--font-body) text-sm font-medium text-[var(--color-text-on-surface)]">
                Phone
              </label>
              <input
                type="tel"
                placeholder="Your phone number"
                className="w-full rounded-[4px] border border-[var(--color-cta-bg)] bg-[var(--color-section-bg)] px-3 py-2 font-(family-name:--font-body) text-sm text-[var(--color-heading)] placeholder:text-[var(--color-body)] focus:ring-1 focus:ring-[var(--color-cta-bg)] focus:outline-none"
              />
            </div>
          )}

          {/* Email */}
          <div className="space-y-1">
            <label className="font-(family-name:--font-body) text-sm font-medium text-[var(--color-text-on-dark)]">
              Email
            </label>
            <div className="relative">
              <input
                type="email"
                placeholder="you@company.com"
                className="w-full rounded-[4px] border border-[var(--color-cta-bg)] bg-[var(--color-section-bg)] px-3 py-2 font-(family-name:--font-body) text-sm text-[var(--color-heading)] placeholder:text-[var(--color-body)] focus:ring-1 focus:ring-[var(--color-cta-bg)] focus:outline-none"
              />
              <span className="absolute top-1/2 right-3 -translate-y-1/2 text-xs text-[var(--color-cta-bg)]">
                ⋮⋮
              </span>
            </div>
          </div>

          {/* State */}
          {block.content.fields.state.show && (
            <div className="space-y-1">
              <label className="font-(family-name:--font-body) text-sm font-medium text-[var(--color-text-on-dark)]">
                State or Territory
              </label>
              <select
                className="w-full rounded-[4px] border border-[var(--color-cta-bg)] bg-[var(--color-section-bg)] px-3 py-2 font-(family-name:--font-body) text-sm text-[var(--color-heading)] focus:ring-1 focus:ring-[var(--color-cta-bg)] focus:outline-none"
                defaultValue=""
              >
                <option value="" disabled className="text-[var(--color-body)]">
                  Your state or territory
                </option>
                <option value="act">Australian Capital Territory</option>
                <option value="nsw">New South Wales</option>
                <option value="nt">Northern Territory</option>
                <option value="qld">Queensland</option>
                <option value="sa">South Australia</option>
                <option value="tas">Tasmania</option>
                <option value="vic">Victoria</option>
                <option value="wa">Western Australia</option>
              </select>
            </div>
          )}

          {/* Message */}
          {block.content.fields.message.show && (
            <div className="space-y-1">
              <Label className="font-(family-name:--font-body) text-sm font-medium text-[var(--color-text-on-dark)]">
                Message
              </Label>
              <textarea
                placeholder="Share a little about your situation – 100% Confidential"
                rows={4}
                className="w-full resize-y rounded-[4px] border border-[var(--color-cta-bg)] bg-[var(--color-section-bg)] px-3 py-2 font-(family-name:--font-body) text-sm text-[var(--color-heading)] placeholder:text-[var(--color-body)] focus:ring-1 focus:ring-[var(--color-cta-bg)] focus:outline-none"
              />
            </div>
          )}

          {/* Submit */}
          <Button
            type="submit"
            className="w-full rounded-[4px] bg-[var(--color-cta-bg)] py-5 text-sm font-medium text-[var(--color-cta-text)] transition-colors hover:bg-[var(--color-cta-hover)]"
          >
            {block.content.cta.label}
          </Button>

          <p className="mt-2 flex items-center justify-center gap-1.5 text-center text-[12px] text-[var(--color-body)]">
            <span>🔒</span> Encrypted Connection. Wisdom protects your privacy.
          </p>
        </form>
      </div>
    </section>
  )
}
