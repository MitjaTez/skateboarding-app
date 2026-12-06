import type { ReactNode } from "react";
import clsx from "clsx";

type DesktopNames =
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
  | "D/Uppercase/10";

type MobileNames =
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

type TextNames = DesktopNames | MobileNames;

interface TextProps {
  name: TextNames;
  mobile?: MobileNames;
  color: string;
  className?: string;
  children: ReactNode;
}

const mobileClassNames: Record<MobileNames, string> = {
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

const desktopClassNames: Record<DesktopNames, string> = {
  "D/128 Semibold":
    "sm:font-semibold sm:text-[4.25rem] sm:leading-[4.5rem] md:text-[4.875rem] md:leading-[5.125rem] lg:text-[6.75rem] lg:leading-[7rem] xl:text-[8rem] xl:leading-[7.625rem] sm:tracking-[-0.04em]",
  "D/100 Semibold":
    "md:font-semibold md:text-[6.25rem] md:leading-[100px] md:tracking-[-0.04em]",
  "D/80 Semibold":
    "md:font-semibold md:text-[5rem] md:leading-[75px] md:tracking-[-0.03em]",
  "D/70 Semibold":
    "md:font-semibold md:text-[4.375rem] md:leading-[70px] md:tracking-[-0.04em]",
  "D/57 Semibold":
    "md:font-semibold md:text-[3.5625rem] md:leading-[70px] md:tracking-[-0.02em]",
  "D/48 Semibold":
    "md:font-semibold md:text-[48px] md:leading-[53px] md:tracking-[-0.02em]",
  "D/44 Regular":
    "md:font-normal md:text-[2.75rem] md:leading-[50px] md:tracking-[-0.02em]",
  "D/35 Semibold":
    "md:font-normal md:text-[35px] md:leading-[40px] md:tracking-[-0.02em]",
  "D/32 Semibold":
    "md:font-normal md:text-[2rem] md:leading-[2.375rem] md:tracking-[0.02em]",
  "D/32 Regular":
    "md:font-normal md:text-[2rem] md:leading-[2.375rem] md:tracking-[0.02em]",
  "D/28 Medium":
    "md:font-semibold md:text-[1.6rem] md:leading-[39px] md:tracking-normal",
  "D/24 Regular":
    "md:font-normal md:text-[1.5rem] md:leading-[140%] md:tracking-[-0.04em]",
  "D/24 Medium":
    "md:font-medium md:text-[1.5rem] md:leading-[140%] md:tracking-normal",
  "D/22 Regular":
    "md:font-normal md:text-[1.375rem] md:leading-[140%] md:tracking-normal",
  "D/22 Medium":
    "md:font-medium md:text-[1.375rem] md:leading-[140%] md:tracking-normal",
  "D/20 Regular":
    "md:font-normal md:text-[1.25rem] md:leading-[140%] md:tracking-normal",
  "D/20 Medium":
    "md:font-medium md:text-[1.25rem] md:leading-[140%] md:tracking-normal",
  "D/18 Regular":
    "md:font-normal md:text-[1.125rem] md:leading-[150%] md:tracking-normal",
  "D/18 Medium":
    "md:font-medium md:text-[1.125rem] md:leading-[120%] md:tracking-normal",
  "D/18 Medium Menu":
    "md:font-medium md:text-[1.125rem] md:leading-[120%] md:tracking-[-0.02em]",
  "D/16 Regular":
    "md:font-normal md:text-[1rem] md:leading-[140%] md:tracking-normal",
  "D/16 Medium":
    "md:font-medium md:text-[1rem] md:leading-[140%] md:tracking-normal",
  "D/14 Regular":
    "md:font-normal md:text-[0.875rem] md:leading-[140%] md:tracking-normal",
  "D/14 Medium":
    "md:font-medium md:text-[0.875rem] md:leading-[140%] md:tracking-normal",
  "D/12 Regular":
    "md:font-normal md:text-[0.75rem] md:leading-[140%] md:tracking-[-0.02em]",
  "D/Uppercase/18":
    "md:font-medium md:text-[1.125rem] md:leading-[120%] md:tracking-[0.04em] md:uppercase",
  "D/Uppercase/15":
    "md:font-medium md:text-[0.9375rem] md:leading-[1.125rem] md:tracking-[0.04em] md:uppercase",
  "D/Uppercase/14":
    "md:font-medium md:text-[0.875rem] md:leading-[120%] md:tracking-[0.05em] md:uppercase",
  "D/Uppercase/12":
    "md:font-medium md:text-[0.75rem] md:leading-[120%] md:tracking-[0.04em] md:uppercase",
  "D/Uppercase/10":
    "md:font-medium md:text-[0.625rem] md:leading-[120%] md:tracking-[0.04em]",
};

const isDesktopName = (name: TextNames): name is DesktopNames =>
  name.startsWith("D/");

const Text = ({ name, mobile, color, className, children }: TextProps) => {
  return (
    <span
      className={clsx(
        "font",
        isDesktopName(name)
          ? [mobile && mobileClassNames[mobile], desktopClassNames[name]]
          : mobileClassNames[name],
        color,
        className,
      )}
    >
      {children}
    </span>
  );
};

export default Text;
