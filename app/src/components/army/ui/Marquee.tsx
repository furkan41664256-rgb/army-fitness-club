import { type ReactNode } from "react";
import { cn } from "../../../lib/utils";

/** Seamless infinite marquee (CSS-driven). Children are duplicated; the track translates -50%. */
export function Marquee({
  children,
  className,
  reverse = false,
  pauseOnHover = true,
}: {
  children: ReactNode;
  className?: string;
  reverse?: boolean;
  pauseOnHover?: boolean;
}) {
  return (
    <div className={cn("group relative flex w-full overflow-hidden", className)}>
      <div
        className={cn(
          "flex min-w-full shrink-0 items-stretch",
          reverse ? "marquee-rev" : "marquee-track",
          pauseOnHover && "group-hover:[animation-play-state:paused]",
        )}
      >
        <div className="flex min-w-full shrink-0 items-stretch gap-5 pr-5">
          {children}
        </div>
        <div
          aria-hidden
          className="flex min-w-full shrink-0 items-stretch gap-5 pr-5"
        >
          {children}
        </div>
      </div>
    </div>
  );
}
