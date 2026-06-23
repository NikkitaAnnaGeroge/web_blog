"use client";

import React from "react";
import { QueryClientProvider } from "@tanstack/react-query";
import { getQueryClient } from "./getQueryClient";

export default function Providers({ children }: { children: React.ReactNode }) {
  // NOTE: Avoid temp state here to prevent creating new queryClient
  // on every render if a parent re-renders.
  const queryClient = getQueryClient();

  return (
    <QueryClientProvider client={queryClient}>
      {children}
    </QueryClientProvider>
  );
}
