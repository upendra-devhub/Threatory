import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "group inline-flex items-center whitespace-nowrap rounded-none transition-colors focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50 aria-busy:thr-btn-pending",
  {
    variants: {
      variant: {
        default:
          "bg-brand text-ink justify-between [@media(hover:hover)]:hover:bg-brand-hover",
        destructive:
          "bg-brand text-ink justify-center [@media(hover:hover)]:hover:bg-brand-hover",
        outline:
          "border border-line bg-transparent text-ink justify-center [@media(hover:hover)]:hover:border-ink [@media(hover:hover)]:hover:bg-white/[0.04]",
        secondary:
          "border border-line bg-secondary text-secondary-foreground justify-center [@media(hover:hover)]:hover:border-ink",
        ghost:
          "bg-transparent text-ink justify-center [@media(hover:hover)]:hover:bg-white/[0.04]",
        link: "bg-transparent text-ink justify-center underline underline-offset-4 [@media(hover:hover)]:hover:decoration-brand",
      },
      size: {
        default:
          "h-12 max-sm:h-[46px] min-w-[168px] pl-[18px] pr-[22px] gap-[11px] font-sg font-[480] text-[18px] max-sm:text-[17.5px] tracking-[-0.5px]",
        sm: "h-10 px-4 gap-2 font-sg font-[480] text-sm",
        lg: "h-12 px-6 gap-2.5 font-sg font-[480] text-base",
        icon: "h-10 w-10 p-0 justify-center",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { buttonVariants };
