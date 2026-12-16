"use client";

// Auth hooks are mobile-only (expo-router, expo-auth-session, expo-apple-authentication,
// react-native, sonner-native). Keeping them out of this barrel stops react-native from
// entering the Next.js module graph. Import from `api-client/hooks/auth`.
export {};
