import type { JSX } from "react";
import { CopyButton } from "@/components/copy-button";

interface SizeResultProps {
  // The accessible name of the copy button.
  readonly copyLabel: string;
  // The text that the copy button copies. It is empty when there is no result.
  readonly copyText: string;
  readonly name: string;
  // The formatted text of the size. It is empty when there is no result.
  readonly size: string;
}

// One result of the constraint dialog in large text, with its copy button.
export const SizeResult = ({
  copyLabel,
  copyText,
  name,
  size,
}: SizeResultProps): JSX.Element => (
  <div className="grid grid-cols-[1fr_auto] items-center gap-1">
    <span className="col-span-2 text-sm text-muted-foreground">{name}</span>
    <output
      aria-label={name}
      className="block min-h-9 text-3xl leading-9 font-semibold tabular-nums"
    >
      {size}
    </output>
    <CopyButton label={copyLabel} text={copyText} />
  </div>
);
