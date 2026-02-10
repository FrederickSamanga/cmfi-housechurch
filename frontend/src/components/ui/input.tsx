import * as React from "react"
import { cn } from "@/lib/utils"

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        // High-contrast base styles for outdoor visibility
        "w-full min-w-0 rounded-lg bg-white px-4 py-4 text-lg text-black",
        // Thick dark border
        "border-2 border-slate-900",
        // Placeholder
        "placeholder:text-slate-500",
        // Focus state with Spirit Cyan ring
        "focus:outline-none focus:border-spirit focus:ring-4 focus:ring-spirit/30",
        // Error state
        "aria-invalid:border-red-600 aria-invalid:ring-red-600/20",
        // Disabled state
        "disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 disabled:bg-slate-100",
        // Prevent iOS zoom on focus
        "text-[16px]",
        className
      )}
      {...props}
    />
  )
}

export { Input }
