import { hslToHex, PaletteProvider, useColorPalette } from "@softsurgery/mobile-hooks";
import { NAV_THEME, THEME } from "@/lib/theme";
import { useColorScheme } from "nativewind";
import React from "react";
import { Stack, router, useRootNavigationState } from "expo-router";
import { createApiClient } from "api-client";
import { ApiProvider, type ApiClient } from "api-client/hooks/context";
import {
  NotificationConfigProvider,
  type NotificationConfig,
} from "@softsurgery/notification-materials/mobile";
import { getUploadById } from "@/api/upload";
import { NotificationType } from "@/types";
import { ThemeProvider } from "expo-router/react-navigation";
import "../global.css";
import "i18n/mobile";
import { Platform, View } from "react-native";
import { cn } from "@softsurgery/lib";
import { StatusBar } from "expo-status-bar";
import { PortalHost } from "@rn-primitives/portal";
import { Toaster } from "sonner-native";
import {
  SafeAreaProvider,
  useSafeAreaInsets,
} from "react-native-safe-area-context";
import { PersistQueryClientProvider } from "@tanstack/react-query-persist-client";
import AsyncStorage from "@react-native-async-storage/async-storage";
import {
  initPersistStores,
  usePreferencePersistStore,
} from "@softsurgery/hooks/stores";

void initPersistStores(AsyncStorage);
import * as SplashScreen from "expo-splash-screen";
import { splashPrevented } from "@/lib/splash-screen";
import { asyncStoragePersister, queryClient } from "@/lib/query-client";
import { KeyboardProvider } from "react-native-keyboard-controller";
import { resolveAppLanguage, useRTL } from "@/hooks/useRTL";
import i18n from "i18n/mobile";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { LoaderProvider } from "@/contexts/LoaderContext";

const DEFAULT_NOTIFICATION_IMAGE = require("@/assets/images/icon.png");

const apiClient: ApiClient = Object.assign(
  createApiClient({
    baseURL: process.env.EXPO_PUBLIC_API_BASE_URL ?? "",
    delayMs: process.env.EXPO_PUBLIC_GLOBAL_DELAY
      ? parseInt(process.env.EXPO_PUBLIC_GLOBAL_DELAY, 10)
      : 0,
    refreshPath: "/client-auth/refresh-token",
    onUnauthorized: () => {
      router.push("/");
    },
  }),
  {
    mediaStorage: {
      getMediaById: (uploadId: number) => getUploadById(uploadId),
    },
  },
);

const notificationConfig: NotificationConfig = {
  safeAreaClassNames: {
    safearea: "flex-1 bg-card",
    wrapper: "flex-1",
  },
  applicationHeaderClassNames: {
    wrapper: "border-b border-border pb-2",
  },
  fallbackImageSource: DEFAULT_NOTIFICATION_IMAGE,
  typeImageSources: {
    [NotificationType.NEW_SIGNIN]: DEFAULT_NOTIFICATION_IMAGE,
    [NotificationType.TEST]: DEFAULT_NOTIFICATION_IMAGE,
  },
  getNotificationDestination: (notification) => {
    switch (String(notification.type)) {
      case NotificationType.NEW_FOLLOWER: {
        const userId = notification.payload?.userId;
        if (!userId) return null;
        return {
          pathname: "/main/account/inspect-profile",
          params: { id: String(userId) },
        };
      }
      case NotificationType.NEW_SIGNIN:
        return { pathname: "/main/account/inspect-profile" };
      default:
        return null;
    }
  },
};

interface RootLayoutContentProps {
  colorScheme: "light" | "dark";
}

function RootLayoutContent({ colorScheme }: RootLayoutContentProps) {
  const insets = useSafeAreaInsets();
  const isRTL = useRTL();
  const { palette } = useColorPalette();

  const [ready, setReady] = React.useState(false);

  // Wait for navigation context to load
  const navigationState = useRootNavigationState();
  React.useEffect(() => {
    if (navigationState) {
      setReady(true);
    }
  }, [navigationState]);

  if (!ready) return null;

  return (
    <ThemeProvider value={NAV_THEME[colorScheme ?? "light"]}>
      <GestureHandlerRootView style={{ flex: 1, direction: "ltr" }}>
        <View
          className={cn("flex-1 light dark:dark bg-background")}
          style={{
            direction: "ltr",
            paddingBottom: Platform.OS === "ios" ? 0 : insets.bottom,
          }}
        >
          <StatusBar style={colorScheme === "dark" ? "light" : "dark"} />
          <Stack
            screenOptions={{
              headerShown: false,
              animation: isRTL ? "slide_from_left" : "slide_from_right",
              // @ts-ignore: customAnimationOnGesture is supported by react-native-screens on iOS
              customAnimationOnGesture: true,
              fullScreenGestureEnabled: true,
              contentStyle: {
                flex: 1,
                backgroundColor: hslToHex(palette.background),
              },
              headerStyle: {
                backgroundColor: hslToHex(palette.card),
              },
              headerTintColor: hslToHex(palette.foreground),
              headerTitleStyle: {
                fontFamily: "Poppins-SemiBold",
                fontSize: 18,
                color: hslToHex(palette.foreground),
              },
            }}
          />
          <Toaster
            duration={1000}
            style={{
              backgroundColor: hslToHex(palette.card),
            }}
          />
          <PortalHost />
        </View>
      </GestureHandlerRootView>
    </ThemeProvider>
  );
}

export default function RootLayout() {
  const { colorScheme } = useColorScheme();
  const isPreferenceReady = usePreferencePersistStore((state) => state.isReady);
  const language = usePreferencePersistStore((state) => state.language);

  const resolvedLanguage = resolveAppLanguage(language);

  if (isPreferenceReady && i18n.language !== resolvedLanguage) {
    void i18n.changeLanguage(resolvedLanguage);
  }

  React.useEffect(() => {
    if (!isPreferenceReady) return;

    void (async () => {
      try {
        await splashPrevented;
        await SplashScreen.hideAsync();
      } catch {}
    })();
  }, [isPreferenceReady]);

  if (!isPreferenceReady) return null;

  return (
    <PaletteProvider theme={THEME}>
      <ThemeProvider value={NAV_THEME[colorScheme ?? "light"]}>
        <PersistQueryClientProvider
          client={queryClient}
          persistOptions={{
            persister: asyncStoragePersister,
            maxAge: 1000 * 60 * 60 * 24,
          }}
        >
          <KeyboardProvider statusBarTranslucent>
            <SafeAreaProvider>
              <ApiProvider client={apiClient}>
                <NotificationConfigProvider value={notificationConfig}>
                  <LoaderProvider>
                    <RootLayoutContent colorScheme={colorScheme ?? "light"} />
                  </LoaderProvider>
                </NotificationConfigProvider>
              </ApiProvider>
            </SafeAreaProvider>
          </KeyboardProvider>
        </PersistQueryClientProvider>
      </ThemeProvider>
    </PaletteProvider>
  );
}
