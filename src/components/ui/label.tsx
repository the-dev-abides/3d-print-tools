import type { ComponentProps, JSX } from "react";
import { cn } from "@/lib/utils";

/*
 * The `htmlFor` prop is mandatory. It is the identifier of the control that
 * the label describes.
 */
type LabelProps = Readonly<
  ComponentProps<"label"> & { readonly htmlFor: string }
>;

export const Label = ({
  className,
  htmlFor,
  ...props
}: LabelProps): JSX.Element => (
  <label
    className={cn(
      "flex items-center gap-2 text-sm leading-none font-medium select-none group-data-[disabled=true]:pointer-events-none group-data-[disabled=true]:opacity-50 peer-disabled:cursor-not-allowed peer-disabled:opacity-50",
      className,
    )}
    data-slot="label"
    htmlFor={htmlFor}
    {...props}
  />
);
