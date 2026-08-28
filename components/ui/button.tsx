import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

/**
 * Stripe-design button variants — design.md
 *
 * button-primary-pill  → bg #533afd, pill radius, 8x16px padding, weight 400
 * button-secondary     → white bg, #533afd text+border, pill radius
 * button-on-dark       → bg #1c1e54 navy, white text, pill radius
 */
const buttonVariants = cva(
  // Base: pill shape, Inter 400, tight transactional padding
  [
    "inline-flex items-center justify-center gap-2 whitespace-nowrap",
    "rounded-[9999px]",          // pill — non-negotiable per design.md
    "px-4 py-2",                 // 8px 16px as spec'd
    "text-[16px] font-[400] leading-none",
    "font-feature-settings: 'ss01'",
    "transition-all duration-150",
    "disabled:pointer-events-none disabled:opacity-50",
    "[&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0",
    "outline-none",
    "focus-visible:ring-2 focus-visible:ring-[#533afd] focus-visible:ring-offset-2",
  ],
  {
    variants: {
      variant: {
        // Single filled CTA voltage — one per band
        default:
          "bg-[#533afd] text-white hover:bg-[#4434d4] active:bg-[#2e2b8c] shadow-sm",
        // Outline secondary — white bg, indigo text+border
        secondary:
          "bg-white text-[#533afd] border border-[#533afd] hover:bg-[#b9b9f9]/20 active:bg-[#b9b9f9]/40",
        // On-dark surface (dashboard chrome / dark band)
        dark:
          "bg-[#1c1e54] text-white hover:bg-[#273951] active:bg-[#0d253d]",
        // Outline — white bg, indigo text+border (alias of secondary intent)
        outline:
          "bg-white text-[#533afd] border border-[#533afd] hover:bg-[#b9b9f9]/20 active:bg-[#b9b9f9]/40",
        // Ghost / nav usage
        ghost:
          "text-[#533afd] hover:bg-[#b9b9f9]/20",
        // Destructive
        destructive:
          "bg-[#ea2261] text-white hover:bg-[#c91d55] active:bg-[#a81748]",
        link:
          "text-[#533afd] underline-offset-4 hover:underline p-0 h-auto rounded-none",
      },
      size: {
        default: "h-10 px-4 py-2",
        sm:      "h-8 px-3 text-[14px]",
        lg:      "h-12 px-6 text-[16px]",
        icon:    "size-10",
        "icon-sm": "size-8",
        "icon-lg": "size-12",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

function Button({
  className,
  variant,
  size,
  asChild = false,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean
  }) {
  const Comp = asChild ? Slot : "button"

  return (
    <Comp
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Button, buttonVariants }
