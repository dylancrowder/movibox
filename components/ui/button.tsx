import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "inline-flex min-h-11 items-center justify-center gap-2 whitespace-nowrap rounded-sm text-sm font-bold ring-offset-background transition-all duration-200 [&_svg]:pointer-events-none [&_svg]:size-[18px] [&_svg]:shrink-0 [&_svg]:stroke-[1.8] focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-secondary/35 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50",
  {
    variants: {
      variant: {
        primary:
          "bg-secondary text-white shadow-card hover:-translate-y-px hover:bg-secondary-600 hover:shadow-card-hover active:translate-y-0 active:shadow-card",
        secondary:
          "bg-primary text-white shadow-card hover:-translate-y-px hover:bg-primary-600 hover:shadow-card-hover active:translate-y-0 active:shadow-card",
        whatsapp:
          "bg-whatsapp text-white shadow-card hover:-translate-y-px hover:bg-whatsapp-600 hover:shadow-card-hover active:translate-y-0 active:shadow-card",
        navigation:
          "h-10 px-0 text-primary shadow-none hover:text-primary-600 hover:underline hover:underline-offset-4",
        tertiary:
          "border border-primary/25 bg-transparent text-primary shadow-none hover:border-primary/40 hover:bg-primary-50 hover:text-primary-700",
        outline:
          "border border-primary bg-transparent text-primary shadow-none hover:bg-primary hover:text-white",
        ghost:
          "text-primary shadow-none hover:bg-primary-50 hover:text-primary-700",
        destructive:
          "bg-error text-white shadow-card hover:-translate-y-px hover:bg-red-700 hover:shadow-card-hover active:translate-y-0",
        link:
          "h-auto px-0 text-primary underline-offset-4 shadow-none hover:underline",
      },
      size: {
        sm: "h-10 px-4 text-xs",
        default: "h-11 px-5",
        lg: "h-12 px-6 text-base",
        icon: "h-10 w-10 p-0",
        "icon-lg": "h-12 w-12 p-0",
      },
      fullWidth: {
        true: "w-full",
        false: "",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "default",
      fullWidth: false,
    },
  }
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, fullWidth, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button"
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, fullWidth, className }))}
        ref={ref}
        {...props}
      />
    )
  }
)
Button.displayName = "Button"

export { Button, buttonVariants }
