import {
  DetailedHTMLProps,
  HTMLAttributes,
  HTMLProps,
  LegacyRef,
  MouseEventHandler,
} from "react";

interface Props extends HTMLProps<HTMLHeadingElement> {}

export function H1({ className, children, ...props }: Props) {
  return (
    <h1
      {...props}
      className={`text-4xl font-extrabold tracking-tight md:text-5xl ${className}`}
    >
      {children}
    </h1>
  );
}

interface h2Props
  extends DetailedHTMLProps<
    HTMLAttributes<HTMLHeadingElement>,
    HTMLHeadingElement
  > {
  ref?: LegacyRef<HTMLHeadingElement> | undefined;
  onClick?: MouseEventHandler<HTMLHeadingElement> | undefined;
}

export function H2({ className, children, onClick, ref, ...props }: h2Props) {
  return (
    <h2
      className={`text-3xl font-bold tracking-tight ${className}`}
      onClick={onClick}
      ref={ref}
      {...props}
    >
      {children}
    </h2>
  );
}

export function H3({ className, children, ...props }: Props) {
  return (
    <h3
      {...props}
      className={`text-2xl font-semibold tracking-tight ${className}`}
    >
      {children}
    </h3>
  );
}
export function P({ className, children, ...props }: Props) {
  return (
    <p
      {...props}
      className={`leading-1 [&:not(:first-child)]:mt-3 text-muted-foreground ${className}`}
    >
      {children}
    </p>
  );
}
