import { cn } from "@/lib/utils";

export function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <textarea
      className={cn(
        "min-h-36 w-full resize-y rounded-xl border border-border bg-surface px-3 py-3 text-sm text-foreground outline-none placeholder:text-muted aria-invalid:border-danger",
        className,
      )}
      {...props}
    />
  );
}
