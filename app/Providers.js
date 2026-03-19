'use client';

import { SessionProvider } from "next-auth/react";
import { DrawerProvider } from "./context/DrawerContext";

export function AuthProvider({ children }) {
  return (
    <SessionProvider>
      <DrawerProvider>
        {children}
      </DrawerProvider>
    </SessionProvider>
  );
}