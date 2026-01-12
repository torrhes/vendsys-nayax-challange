import * as React from "react"

import { cn } from "@/lib/utils"

function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        "placeholder:text-muted-foreground flex field-sizing-content min-h-16 w-full rounded-none border-0 border-b bg-transparent px-0 py-2 text-base transition-[border-color] outline-none disabled:cursor-not-allowed disabled:opacity-50 md:text-sm",
        "border-b-[#DDDDDD] border-b-[1.3px]",
        "focus-visible:border-b-primary focus-visible:outline-none",
        "aria-invalid:border-b-destructive",
        className
      )}
      {...props}
    />
  )
}

export { Textarea }
