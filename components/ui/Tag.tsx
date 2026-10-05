import type { ReactNode } from "react";
import { Text } from "@/components/ui/Text";

/**
 * Small label for a post category.
 */
export function Tag({ children }: { children: ReactNode }) {
  return (
    <Text variant="caption" className="block bg-tag px-0.5 text-basement-light-grey">
      {children}
    </Text>
  );
}
