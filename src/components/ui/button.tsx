import { Button as ButtonPrimitive } from "@base-ui/react/button";

import type { VariantProps } from "class-variance-authority";
import type { JSX } from "react";
import { buttonVariants } from "@/components/ui/button-variants";
import { cn } from "@/lib/utils";

type ButtonProps = Readonly<
  ButtonPrimitive.Props & VariantProps<typeof buttonVariants>
>;

export const Button = ({
  className,
  variant = "default",
  size = "default",
  ...props
}: ButtonProps): JSX.Element => (
  <ButtonPrimitive
    className={cn(buttonVariants({ className, size, variant }))}
    data-slot="button"
    {...props}
  />
);
