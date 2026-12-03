import React, { createContext, useContext } from "react";
import type { createApiClient } from "../../index";

export type ApiClient = ReturnType<typeof createApiClient> & {
  mediaStorage: {
    getMediaById: (
      uploadId: number,
      opts?: { width?: number; height?: number; quality?: number },
    ) => unknown;
  };
};

const ApiContext = createContext<ApiClient | null>(null);

export interface ApiProviderProps {
  client: ApiClient;
  children: React.ReactNode;
}

export function ApiProvider({ client, children }: ApiProviderProps) {
  return <ApiContext.Provider value={client}>{children}</ApiContext.Provider>;
}

export function useApi(): ApiClient {
  const ctx = useContext(ApiContext);
  if (!ctx) {
    throw new Error("useApi must be used within an ApiProvider");
  }
  return ctx;
}
