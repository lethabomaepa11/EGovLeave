"use client";
import { AuthProvider } from "./auth-provider";

export const AppProviders = ({ children }: { children: React.ReactNode }) => (
  <AuthProvider>{children}</AuthProvider>
);
