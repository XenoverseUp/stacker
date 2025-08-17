import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-[15px] font-medium transition-colors disabled:pointer-events-none disabled:opacity-40 shrink-0 select-none outline-none",
  {
    variants: {
      variant: {
        plain:
          "bg-transparent text-blue-500 [&_svg]:fill-blue-500 [&_svg]:stroke-blue-500 hover:opacity-80 active:opacity-60",
        gray: "bg-zinc-100 text-blue-500 [&_svg]:fill-blue-500 [&_svg]:stroke-blue-500 hover:bg-zinc-200 active:bg-zinc-300",
        tinted:
          "bg-[#DAEEFF] text-blue-600 [&_svg]:fill-blue-500 [&_svg]:stroke-blue-500 hover:bg-blue-200 active:bg-blue-300",
        filled:
          "bg-blue-500 text-white [&_svg]:fill-white [&_svg]:stroke-white hover:bg-blue-600 active:bg-blue-700",
      },
      size: {
        sm: "h-7.5 px-2.5 text-xs gap-0.5",
        md: "h-8.5 px-3 text-sm gap-1",
        lg: "h-12 px-4 text-base gap-1.5 rounded-xl",
      },
      noFill: {
        true: "[&_svg]:fill-none",
      },
      noStroke: {
        true: "[&_svg]:stroke-none",
      },
    },
    defaultVariants: {
      variant: "plain",
      size: "md",
      noFill: undefined,
      noStroke: undefined,
    },
  },
);

interface ButtonProps
  extends React.ComponentProps<"button">,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        ref={ref}
        className={cn(buttonVariants({ variant, size, className }))}
        {...props}
      />
    );
  },
);

Button.displayName = "Button";

export { Button, buttonVariants };
