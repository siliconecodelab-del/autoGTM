import * as React from "react"

import { cn } from "@/lib/utils"

/**
 * Stripe textarea — same token spec as text-input
 *
 * bg #ffffff · border #a8c3de · radius 6px · padding 8px 12px
 * focus → border #533afd · font 15px/300/ss01
 */
function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        "w-full min-h-[120px]",
        "rounded-[6px]",
        "border border-[#a8c3de]",
        "bg-white",
        "px-3 py-2",
        "text-[15px] font-[300] leading-[1.4]",
        "[font-feature-settings:'ss01']",
        "text-[#0d253d]",
        "placeholder:text-[#64748d]",
        "focus:outline-none focus:border-[#533afd] focus:ring-2 focus:ring-[#533afd]/20",
        "aria-invalid:border-[#ea2261] aria-invalid:ring-2 aria-invalid:ring-[#ea2261]/20",
        "disabled:cursor-not-allowed disabled:opacity-50 disabled:bg-[#f6f9fc]",
        "shadow-[rgba(0,55,112,0.08)_0_1px_3px]",
        "transition-[border-color,box-shadow] duration-150",
        "resize-none",
        className
      )}
      {...props}
    />
  )
}

export { Textarea }
