import * as React from "react";
import { cn } from "@/lib/utils";

export interface AvatarProps extends React.HTMLAttributes<HTMLDivElement> {
  src?: string;
  fallback?: string;
}

export const Avatar = React.forwardRef<HTMLDivElement, AvatarProps>(
  ({ className, src, fallback, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          "relative flex shrink-0 items-center justify-center rounded-full overflow-hidden bg-muted",
          className,
        )}
        {...props}
      >
        {src ? (
          <img
            src={src}
            alt=""
            className="aspect-square size-full object-cover"
          />
        ) : (
          <div className="aspect-square size-full flex items-center justify-center text-sm font-medium text-muted-foreground">
            {fallback || "?"}
          </div>
        )}
      </div>
    );
  },
);
Avatar.displayName = "Avatar";