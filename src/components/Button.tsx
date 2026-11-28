import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

type Variant = "primary" | "whatsapp" | "outline";

// Orange buttons use dark text at >= 19.2px bold, which qualifies as "large text"
// (contrast 3.75:1 >= 3:1 required). Never put small text on the orange background.
const VARIANTS: Record<Variant, string> = {
  primary: "bg-brand text-dark text-[1.2rem] font-bold hover:brightness-95",
  whatsapp: "bg-wa text-white text-base font-semibold hover:brightness-110",
  outline: "border-2 border-dark bg-white text-dark text-base font-semibold hover:bg-cream",
};

const BASE =
  "inline-flex min-h-[52px] items-center justify-center gap-2 rounded-2xl px-6 py-3 text-center transition active:scale-[.98]";

type Props = { variant?: Variant; children: ReactNode; className?: string; href: string; external?: boolean } & Omit<
  ComponentProps<"a">,
  "href" | "className" | "children"
>;

export function ButtonLink({ variant = "primary", className = "", href, external, children, ...rest }: Props) {
  const cls = `${BASE} ${VARIANTS[variant]} ${className}`;
  if (external) {
    return (
      <a href={href} className={cls} target="_blank" rel="noopener noreferrer" {...rest}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={cls} {...rest}>
      {children}
    </Link>
  );
}

export const buttonClass = (variant: Variant = "primary", className = "") => `${BASE} ${VARIANTS[variant]} ${className}`;
