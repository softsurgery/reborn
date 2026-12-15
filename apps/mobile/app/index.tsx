import React from "react";
import { router } from "expo-router";
import { useColorScheme } from "nativewind";
import * as Font from "expo-font";
import { setAndroidNavigationBar } from "@softsurgery/mobile-components/lib/android-navigation-bar";
import { Appearance, Platform, View } from "react-native";
import * as SplashScreen from "expo-splash-screen";
import { usePreferencePersistStore } from "@softsurgery/hooks/stores";
import { useTranslation } from "i18n";
import * as Localization from "expo-localization";
import { useQueryParam } from "@softsurgery/mobile-hooks";

SplashScreen.preventAutoHideAsync();

export default function ScreenRedirect() {
  const { i18n } = useTranslation();
  const { setColorScheme } = useColorScheme();
  const { isReady, theme, language } = usePreferencePersistStore();
  const resolvedTheme = useQueryParam("theme", theme);
  const resolvedLanguage = useQueryParam("lang", language);

  const [fontsLoaded] = Font.useFonts({
    "Poppins-Black": require("../assets/fonts/Poppins/Poppins-Black.ttf"),
    "Poppins-BlackItalic": require("../assets/fonts/Poppins/Poppins-BlackItalic.ttf"),
    "Poppins-Bold": require("../assets/fonts/Poppins/Poppins-Bold.ttf"),
    "Poppins-BoldItalic": require("../assets/fonts/Poppins/Poppins-BoldItalic.ttf"),
    "Poppins-ExtraBold": require("../assets/fonts/Poppins/Poppins-ExtraBold.ttf"),
    "Poppins-ExtraBoldItalic": require("../assets/fonts/Poppins/Poppins-ExtraBoldItalic.ttf"),
    "Poppins-ExtraLight": require("../assets/fonts/Poppins/Poppins-ExtraLight.ttf"),
    "Poppins-ExtraLightItalic": require("../assets/fonts/Poppins/Poppins-ExtraLightItalic.ttf"),
    "Poppins-Italic": require("../assets/fonts/Poppins/Poppins-Italic.ttf"),
    "Poppins-Light": require("../assets/fonts/Poppins/Poppins-Light.ttf"),
    "Poppins-LightItalic": require("../assets/fonts/Poppins/Poppins-LightItalic.ttf"),
    "Poppins-Medium": require("../assets/fonts/Poppins/Poppins-Medium.ttf"),
    "Poppins-MediumItalic": require("../assets/fonts/Poppins/Poppins-MediumItalic.ttf"),
    Poppins: require("../assets/fonts/Poppins/Poppins-Regular.ttf"),
    "Poppins-SemiBold": require("../assets/fonts/Poppins/Poppins-SemiBold.ttf"),
    "Poppins-SemiBoldItalic": require("../assets/fonts/Poppins/Poppins-SemiBoldItalic.ttf"),
    "Poppins-Thin": require("../assets/fonts/Poppins/Poppins-Thin.ttf"),
    "Poppins-ThinItalic": require("../assets/fonts/Poppins/Poppins-ThinItalic.ttf"),
  });

  const hasBootstrapped = React.useRef(false);

  React.useEffect(() => {
    if (!isReady || hasBootstrapped.current) return;
    hasBootstrapped.current = true;

    if (resolvedTheme !== theme) {
      usePreferencePersistStore.getState().setTheme(resolvedTheme);
    }
    if (resolvedLanguage !== language) {
      usePreferencePersistStore.getState().setLanguage(resolvedLanguage);
    }

    setColorScheme(resolvedTheme);
    if (Platform.OS === "android") {
      const activeTheme =
        resolvedTheme === "system"
          ? (Appearance.getColorScheme() ?? "light")
          : resolvedTheme;
      setAndroidNavigationBar(activeTheme === "dark" ? "dark" : "light");
    }

    let lang = resolvedLanguage;
    if (lang === "system") {
      lang =
        (Localization.getLocales()[0]?.languageCode as "en" | "fr" | "ar") ||
        "en";
    }
    void i18n.changeLanguage(lang);
    router.replace("/main");
  }, [
    isReady,
    theme,
    resolvedTheme,
    language,
    resolvedLanguage,
    setColorScheme,
    i18n,
    fontsLoaded,
  ]);

  return <View className="flex-1" />;
}
