import * as React from "react";
import * as Icon from "lucide-react";

import { cn } from "@/lib/utils";

export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  icon?: {
    value?: keyof typeof Icon | undefined;
    className?: string;
    onClick?: () => void;
  };
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type, icon, ...props }, ref) => {
    const IconComponent = icon?.value
      ? (Icon[icon.value] as React.ElementType)
      : null;

    return (
      <div className="relative flex items-center">
        <input
          type={type}
          className={cn(
            "flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50",
            {
              "pr-[39px]": icon?.value,
            },
            className
          )}
          ref={ref}
          {...props}
        />
        {IconComponent && (
          <span
            onClick={icon?.onClick}
            className="absolute z-10 bg-transparent h-8 w-9 flex items-center justify-center right-1"
          >
            <IconComponent
              className={cn(
                "w-5 h-5 stroke-1 text-muted-foreground",
                icon?.className
              )}
            />
          </span>
        )}
      </div>
    );
  }
);
Input.displayName = "Input";

export { Input };
