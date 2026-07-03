import * as React from "react";
import Link from "next/link";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:outline-1 focus-visible:outline-accent/40 disabled:pointer-events-none disabled:opacity-50 cursor-pointer",
  {
    variants: {
      variant: {
        default:
          "bg-primary text-white shadow-sm hover:bg-primary-hover hover:shadow-md rounded-full px-6 py-3",
        secondary:
          "bg-surface text-text-main border border-border shadow-sm hover:bg-surface-muted rounded-full px-6 py-3",
        ghost:
          "text-text-muted hover:text-text-main hover:bg-surface-muted rounded-xl px-4 py-2",
        accent:
          "bg-accent text-white shadow-sm hover:bg-accent/90 hover:shadow-md rounded-full px-6 py-3",
        link:
          "text-primary underline-offset-4 hover:underline p-0 h-auto",
      },
      size: {
        default: "h-11 px-6 py-3",
        sm: "h-9 px-4 text-sm",
        lg: "h-12 px-8 text-base",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

interface ButtonBaseProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

interface ButtonAsLinkProps extends ButtonBaseProps {
  asChild: true;
  href: string;
}

interface ButtonAsButtonProps extends ButtonBaseProps {
  asChild?: false;
  href?: never;
}

type ButtonProps = ButtonAsLinkProps | ButtonAsButtonProps;

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild, href, children, ...props }, ref) => {
    const classes = cn(buttonVariants({ variant, size, className }));

    if (asChild && href) {
      return (
        <Link href={href} className={classes}>
          {children}
        </Link>
      );
    }

    return (
      <button className={classes} ref={ref} {...props}>
        {children}
      </button>
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
