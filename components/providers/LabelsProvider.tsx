"use client";

import { createContext, useContext, type ReactNode } from "react";
import { SITE_SETTINGS_QUERY_RESULT } from "@/sanity.types";

export type Labels = NonNullable<SITE_SETTINGS_QUERY_RESULT>["labels"];

const LabelsContext = createContext<Labels>(null);

/**
 * Hands the interface labels from Sanity to client components,
 * so none of them needs the text passed down as props.
 */
export function LabelsProvider({
  labels,
  children
}: {
  labels: Labels;
  children: ReactNode;
}) {
  return (
    <LabelsContext value={labels}>
      {children}
    </LabelsContext>
  );
}

export function useLabels() {
  return useContext(LabelsContext);
}
