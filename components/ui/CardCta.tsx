import { ArrowIcon } from "@/components/ui/ArrowIcon";
import { buttonStyles, type ButtonVariant } from "@/components/ui/buttonStyles";

type CardCtaProps = {
  label: string;
  variant: ButtonVariant;
  className?: string;
};

/**
 * The button drawn on a card. It is decoration: the card's title is the link.
 * An arrow slides out of it while the card is hovered or holds focus, so the
 * card must have the `group` class.
 */
export function CardCta({ label, variant, className }: CardCtaProps) {
  return (
    <span aria-hidden className={buttonStyles(variant, className)}>
      {label}
      <span className="flex w-0 justify-end overflow-hidden opacity-0 transition-[width,opacity] duration-300 group-hover:w-4 group-hover:opacity-100 group-focus-within:w-4 group-focus-within:opacity-100">
        <ArrowIcon direction="right" className="shrink-0" />
      </span>
    </span>
  );
}
