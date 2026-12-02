import type { ButtonHTMLAttributes, ReactNode } from "react";
import clsx from "clsx";

type ButtonVariant =
  | "white"
  | "warning"
  | "success"
  | "submit"
  | "accent"
  | "darkAccent"
  | "outlineAccent";

type ButtonSize = "large" | "medium" | "small";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children: ReactNode;
}

const baseClasses =
  "rounded-lg font-medium transition duration-300 cursor-pointer";

const variantClasses: Record<ButtonVariant, string> = {
  white: "border-2 border-black/50 bg-white/50 hover:opacity-60",
  warning: "bg-red-500 text-black hover:opacity-60",
  success:
    "bg-blue-400 border border-blue-500 hover:bg-blue-500 hover:opacity-60",
  submit: "bg-teal-600 hover:opacity-60 text-white",
  accent: "bg-accent text-black border-2 border-accent hover:opacity-80",
  darkAccent: "bg-black/40 border border-white hover:opacity-50",
  outlineAccent:
    "border border-accent/25 bg-accent/10 text-accent hover:bg-accent hover:text-black",
};

const sizeClasses: Record<ButtonSize, string> = {
  large: "px-6 py-3 text-xl",
  medium: "px-5 py-2.5 text-xl",
  small: "px-5 py-1.5 text-xl",
};

export const buttonClasses = (
  variant: ButtonVariant = "white",
  size: ButtonSize = "medium",
  className?: string,
) => clsx(baseClasses, variantClasses[variant], sizeClasses[size], className);

const Button = ({
  variant = "white",
  size = "medium",
  className,
  children,
  type = "button",
  ...props
}: ButtonProps) => {
  return (
    <button
      type={type}
      className={buttonClasses(variant, size, className)}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;
