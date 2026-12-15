import "./persist-storage";
import { createApiClient } from "api-client";
import {
  createMobileMediaStorageResource,
  createMobileUploadResource,
} from "@softsurgery/storage-consumer/mobile";
import { performLogout } from "@/lib/logout";

const baseURL = process.env.EXPO_PUBLIC_API_BASE_URL || "";
const delayMs = process.env.EXPO_PUBLIC_GLOBAL_DELAY
  ? parseInt(process.env.EXPO_PUBLIC_GLOBAL_DELAY, 10)
  : 0;

export function createMobileApi() {
  const client = createApiClient({
    baseURL,
    delayMs,
    refreshPath: "/client-auth/refresh-token",
    onUnauthorized: () => {
      performLogout();
    },
  });

  return {
    ...client,
    upload: createMobileUploadResource(client.http),
    mediaStorage: createMobileMediaStorageResource(baseURL),
  };
}

export type MobileApi = ReturnType<typeof createMobileApi>;

export const api = createMobileApi();
