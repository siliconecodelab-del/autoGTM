import * as React from "react"

import { cn } from "@/lib/utils"

/**
 * Stripe text-input — design.md `text-input` component
 *
 * bg #ffffff · text #0d253d · border #a8c3de (hairline-input)
 * radius 6px (rounded.sm) · padding 8px 12px
 * focus → border #533afd (primary)
 * font: 15px / 300 / ss01
 */
function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        // Base — Stripe text-input spec
        "h-10 w-full min-w-0",
        "rounded-[6px]",                        // rounded.sm
        "border border-[#a8c3de]",              // hairline-input
        "bg-white",
        "px-3 py-2",                            // 8px 12px
        "text-[15px] font-[300] leading-[1.4]", // body-md
        "[font-feature-settings:'ss01']",
        "text-[#0d253d]",                       // ink
        "placeholder:text-[#64748d]",           // ink-mute
        // Focus → indigo border (text-input-focused)
        "focus:outline-none focus:border-[#533afd] focus:ring-2 focus:ring-[#533afd]/20",
        // Invalid
        "aria-invalid:border-[#ea2261] aria-invalid:ring-2 aria-invalid:ring-[#ea2261]/20",
        // Disabled
        "disabled:cursor-not-allowed disabled:opacity-50 disabled:bg-[#f6f9fc]",
        // File input
        "file:text-[#0d253d] file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium",
        "shadow-[rgba(0,55,112,0.08)_0_1px_3px]", // stripe elevation 1
        "transition-[border-color,box-shadow] duration-150",
        className
      )}
      {...props}
    />
  )
}

export { Input }
