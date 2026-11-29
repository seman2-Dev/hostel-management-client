import { cn } from "@/lib/utils";

export function LogoMark({ className }: { className?: string }) {
  return (
    <img
      src="/hostel-logo.jpeg"
      alt=""
      className={cn("size-9 rounded-full object-contain", className)}
      aria-hidden="true"
    />
  );
}
