import type { JSX } from "react";

interface SizeResultProps {
  readonly name: string;
  // The formatted text of the size. It is empty when there is no result.
  readonly size: string;
}

// One result of the constraint dialog in large text.
export const SizeResult = ({ name, size }: SizeResultProps): JSX.Element => (
  <div className="grid gap-1">
    <span className="text-sm text-muted-foreground">{name}</span>
    <output
      aria-label={name}
      className="block min-h-9 text-3xl leading-9 font-semibold tabular-nums"
    >
      {size}
    </output>
  </div>
);
