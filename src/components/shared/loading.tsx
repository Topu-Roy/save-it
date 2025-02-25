import { Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

export default function Loading({ className }: { className?: string }) {
  return <Loader2 className={cn("text-primary size-8 animate-spin", className)} />;
}
