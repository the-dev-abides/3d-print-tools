import { Link } from "react-router";

import type { JSX } from "react";
import { startAddress } from "@/lib/page-addresses";

interface NotFoundScreenProps {
  readonly message: string;
}

// The screen for a page address that shows nothing.
export const NotFoundScreen = ({
  message,
}: NotFoundScreenProps): JSX.Element => (
  <section className="flex flex-col items-start gap-4">
    <h2 className="text-2xl font-semibold">Not found</h2>
    <p className="text-muted-foreground">{message}</p>
    <Link
      className="text-primary underline underline-offset-4"
      to={startAddress}
    >
      Go to the project list
    </Link>
  </section>
);
