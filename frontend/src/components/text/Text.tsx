import type { ReactNode } from "react";
import clsx from "clsx";

type TextNames =
  | "D/128 Semibold"
  | "D/100 Semibold"
  | "D/80 Semibold"
  | "D/70 Semibold"
  | "D/57 Semibold"
  | "D/48 Semibold"
  | "D/44 Regular"
  | "D/35 Semibold"
  | "D/32 Semibold"
  | "D/32 Regular"
  | "D/28 Medium"
  | "D/24 Regular"
  | "D/24 Medium"
  | "D/22 Regular"
  | "D/22 Medium"
  | "D/20 Regular"
  | "D/20 Medium"
  | "D/18 Regular"
  | "D/18 Medium"
  | "D/18 Medium Menu"
  | "D/16 Regular"
  | "D/16 Medium"
  | "D/14 Regular"
  | "D/14 Medium"
  | "D/12 Regular"
  | "D/Uppercase/18"
  | "D/Uppercase/15"
  | "D/Uppercase/14"
  | "D/Uppercase/12"
  | "D/Uppercase/10"
  | "M/50"
  | "M/44"
  | "M/40"
  | "M/33"
  | "M/26 Medium"
  | "M/24"
  | "M/21"
  | "M/18"
  | "M/16 Medium"
  | "M/16 Regular"
  | "M/14 Medium"
  | "M/14 Regular"
  | "M/Uppercase/14"
  | "M/Uppercase/11";

interface TextProps {
  name: TextNames;
  color: string;
  className?: string;
  children: ReactNode;
}

const classNames: Record<TextNames, string> = {
  "D/128 Semibold":
    "font-semibold sm:text-[4.25rem] sm:leading-[4.5rem] md:text-[4.875rem] md:leading-[5.125rem] lg:text-[6.75rem] lg:leading-[7rem] xl:text-[8rem] xl:leading-[7.625rem] tracking-[-0.04em]",
  "D/100 Semibold":
    "font-semibold text-[6.25rem] leading-[100px] tracking-[-0.04em]",
  "D/80 Semibold":
    "font-semibold text-[5rem] leading-[75px] tracking-[-0.03em]",
  "D/70 Semibold":
    "font-semibold text-[4.375rem] leading-[70px] tracking-[-0.04em]",
  "D/57 Semibold":
    "font-semibold text-[3.5625rem] leading-[70px] tracking-[-0.02em]",
  "D/48 Semibold":
    "font-semibold text-[48px] leading-[53px] tracking-[-0.02em]",
  "D/44 Regular":
    "font-normal text-[2.75rem] leading-[50px] tracking-[-0.02em]",
  "D/35 Semibold": "font-normal text-[35px] leading-[40px] tracking-[-0.02em]",
  "D/32 Semibold":
    "font-normal text-[2rem] leading-[2.375rem] tracking-[0.02em]",
  "D/32 Regular":
    "font-normal text-[2rem] leading-[2.375rem] tracking-[0.02em]",
  "D/28 Medium": "font-semibold text-[1.6rem] leading-[39px]",
  "D/24 Regular": "font-normal text-[1.5rem] leading-[140%] tracking-[-0.04em]",
  "D/24 Medium": "font-medium text-[1.5rem] leading-[140%]",
  "D/22 Regular": "font-normal text-[1.375rem] leading-[140%]",
  "D/22 Medium": "font-medium text-[1.375rem] leading-[140%]",
  "D/20 Regular": "font-normal text-[1.25rem] leading-[140%]",
  "D/20 Medium": "font-medium text-[1.25rem] leading-[140%]",
  "D/18 Regular": "font-normal text-[1.125rem] leading-[150%]",
  "D/18 Medium": "font-medium text-[1.125rem] leading-[120%]",
  "D/18 Medium Menu":
    "font-medium text-[1.125rem] leading-[120%] tracking-[-0.02em]",
  "D/16 Regular": "font-normal text-[1rem] leading-[140%]",
  "D/16 Medium": "font-medium text-[1rem] leading-[140%]",
  "D/14 Regular": "font-normal text-[0.875rem] leading-[140%]",
  "D/14 Medium": "font-medium text-[0.875rem] leading-[140%]",
  "D/12 Regular":
    "font-normal text-[0.75rem] leading-[140%] tracking-[-0.02em]",
  "D/Uppercase/18":
    "font-medium text-[1.125rem] leading-[120%] tracking-[0.04em] uppercase",
  "D/Uppercase/15":
    "font-medium text-[0.9375rem] leading-[1.125rem] tracking-[0.04em] uppercase",
  "D/Uppercase/14":
    "font-medium text-[0.875rem] leading-[120%] tracking-[0.05em] uppercase",
  "D/Uppercase/12":
    "font-medium text-[0.75rem] leading-[120%] tracking-[0.04em] uppercase",
  "D/Uppercase/10":
    "font-medium text-[0.625rem] leading-[120%] tracking-[0.04em]",
  "M/50": "font-semibold text-[3.125rem] leading-[100%] tracking-[-0.04em]",
  "M/44": "font-semibold text-[2.75rem] leading-[2.625rem] tracking-[-0.03em]",
  "M/40": "font-semibold text-[2.5rem] leading-[40px] tracking-[-0.01em]",
  "M/33": "font-semibold text-[2.0625rem] leading-[120%] tracking-[-0.04em]",
  "M/26 Medium": "font-medium text-[1.625rem] leading-[2rem] tracking-[0.02em]",
  "M/24": "font-normal text-[1.5rem] leading-[24.29px] tracking-[-0.02em]",
  "M/21": "font-semibold text-[1.3125rem] leading-[120%] tracking-[-0.01em]",
  "M/18": "font-semibold text-[1.125rem] leading-[24.29px] tracking-[-0.02em]",
  "M/16 Medium": "font-medium text-[1rem] leading-[139%] tracking-[-0.02em]",
  "M/16 Regular": "font-normal text-[1rem] leading-[139%]",
  "M/14 Medium":
    "font-medium text-[0.875rem] leading-[139%] tracking-[-0.02em]",
  "M/14 Regular": "font-normal text-[0.875rem] leading-[140%]",
  "M/Uppercase/14":
    "font-medium text-[0.875rem] leading-[120%] tracking-[0.04em] uppercase",
  "M/Uppercase/11":
    "font-medium text-[0.6875rem] leading-[120%] tracking-[0.04em] uppercase",
};

const Text = ({ name, color, className, children }: TextProps) => {
  return (
    <span className={clsx("font", classNames[name], color, className)}>
      {children}
    </span>
  );
};

export default Text;
