import {
  createAxios,
  type AxiosAuthAdapter,
  type CreateAxiosConfig,
} from "@softsurgery/lib/axios";
import { useAuthPersistStore } from "@softsurgery/hooks/stores";
import { createResources } from "./resources";

const defaultAuth: AxiosAuthAdapter = {
  getAccessToken: () => useAuthPersistStore.getState().accessToken || undefined,
  getRefreshToken: () =>
    useAuthPersistStore.getState().refreshToken || undefined,
  setTokens: (accessToken, refreshToken) =>
    useAuthPersistStore.getState().setTokens(accessToken, refreshToken),
  logout: () => useAuthPersistStore.getState().logout(),
  isAuthenticated: () => {
    const state = useAuthPersistStore.getState();
    return state.isAuthenticated || !!state.accessToken;
  },
};

export type CreateApiClientConfig = CreateAxiosConfig;

export function createApiClient(config: CreateApiClientConfig) {
  const http = createAxios({
    ...config,
    auth: config.auth ?? defaultAuth,
  });
  return { http, ...createResources(http) };
}

export {
  createAxios,
  type AxiosAuthAdapter,
  type CreateAxiosConfig,
} from "@softsurgery/lib/axios";
export { createResources } from "./resources";
export type { ApiResources } from "./resources";
export type { AuthResource } from "./resources/auth";
export type { ClientAuthResource } from "./resources/client-auth";
export type { ContentPageResource } from "./resources/content";
export type { UserResource } from "./resources/users";
export type { RoleResource } from "./resources/roles";
export type { PermissionResource } from "./resources/permission";
export type { UploadResource } from "./resources/storage";
export {
  buildViewQueryString,
  type MediaStorageResource,
  type MediaStorageViewOptions,
} from "./resources/media-storage";
export * from "./hooks";
export * from "./types";
