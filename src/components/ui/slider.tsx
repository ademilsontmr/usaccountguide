import * as React from "react";
import * as SliderPrimitive from "@radix-ui/react-slider";

import { cn } from "@/lib/utils";

/*
 * The thumb is the element with role="slider", so it is the one that needs the
 * accessible name: aria-label and aria-labelledby passed to <Slider> go to it
 * rather than to the root. The thumb is a 24px touch target (WCAG 2.2 target
 * size) drawn as a 16px dot.
 */
const Slider = React.forwardRef<
  React.ElementRef<typeof SliderPrimitive.Root>,
  React.ComponentPropsWithoutRef<typeof SliderPrimitive.Root>
>(({ className, "aria-label": ariaLabel, "aria-labelledby": ariaLabelledby, ...props }, ref) => (
  <SliderPrimitive.Root
    ref={ref}
    className={cn("relative flex w-full touch-none select-none items-center", className)}
    {...props}
  >
    <SliderPrimitive.Track className="relative h-1.5 w-full grow overflow-hidden rounded-full bg-primary/20">
      <SliderPrimitive.Range className="absolute h-full bg-primary" />
    </SliderPrimitive.Track>
    <SliderPrimitive.Thumb
      aria-label={ariaLabel}
      aria-labelledby={ariaLabelledby}
      className="group flex size-6 items-center justify-center rounded-full focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50"
    >
      <span className="block size-4 rounded-full border border-primary/50 bg-background shadow transition-colors group-focus-visible:ring-1 group-focus-visible:ring-ring" />
    </SliderPrimitive.Thumb>
  </SliderPrimitive.Root>
));
Slider.displayName = SliderPrimitive.Root.displayName;

export { Slider };
