/** Shared by Astro and React components so every button on the site looks the same. */
export type ButtonVariant = "brand" | "dark" | "outline" | "outline-soft";
export type ButtonSize = "regular" | "large";

const baseClasses =
  "inline-flex items-center justify-center rounded-lg font-bold transition-colors " +
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink " +
  "disabled:cursor-not-allowed disabled:opacity-50";

const classesByVariant: Record<ButtonVariant, string> = {
  brand: "bg-brand text-ink hover:bg-brand-strong",
  dark: "bg-ink text-white hover:bg-ink-soft",
  outline: "border-[1.5px] border-ink text-ink hover:bg-surface",
  "outline-soft": "border-[1.5px] border-line-strong text-ink hover:bg-surface",
};

const classesBySize: Record<ButtonSize, string> = {
  regular: "min-h-12 px-6 text-base",
  large: "min-h-14 px-8 text-lg",
};

export function getButtonClasses(
  variant: ButtonVariant = "brand",
  size: ButtonSize = "regular",
): string {
  return `${baseClasses} ${classesByVariant[variant]} ${classesBySize[size]}`;
}
