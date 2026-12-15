import React from "react";
import { useLayoutConfig } from "@softsurgery/contexts";
import {
  hslToHex,
  useColorPalette,
  useRTL,
  useScreenOrientation,
} from "@softsurgery/mobile-hooks";
import { Tabs, useSegments } from "expo-router";
import { ColorValue, GestureResponderEvent, Platform } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useTranslation } from "react-i18next";
import {
  LayoutGrid,
  LucideIcon,
  MessageCircle,
  Telescope,
  Wallet,
} from "lucide-react-native";
import {
  MenuTabAvatar,
  VibratingTabButton,
} from "@softsurgery/mobile-components";
import { ActionSheetRef } from "react-native-actions-sheet";
import { BottomTabBarButtonProps } from "expo-router/build/layouts/TabsClient.js";
import * as Haptics from "expo-haptics";
import { ProfileQuickMenuActionSheet } from "@/components/profile/ProfileQuickMenuActionSheet";
import { Icon } from "@softsurgery/mobile-ui";

export default function TabLayout() {
  const { palette } = useColorPalette();
  const { hasBackground } = useLayoutConfig();
  const segments = useSegments();

  const { isLandscape } = useScreenOrientation();
  const insets = useSafeAreaInsets();
  const topPadding = Math.min(insets.bottom, isLandscape ? 10 : 16);
  const bottomPadding =
    Platform.OS === "android"
      ? insets.bottom
      : Math.min(insets.bottom, isLandscape ? 10 : 16);
  const bottomHeightExtra =
    Platform.OS === "android"
      ? insets.bottom
      : Math.min(insets.bottom, isLandscape ? 12 : 24);

  const isRTL = useRTL();
  const { t } = useTranslation("screens");

  const orderedTabs = React.useMemo(() => {
    const tabs = [
      {
        name: "explore",
        title: "explore",
        label: t("screens.explore"),
        icon: Telescope,
      },
      {
        name: "chat",
        title: "chat",
        label: t("screens.chat"),
        icon: MessageCircle,
      },
      {
        name: "index",
        title: "home",
        label: t("screens.primary"),
        icon: LayoutGrid,
      },
      {
        name: "finance",
        title: "finance",
        label: t("screens.finance"),
        icon: Wallet,
      },
      {
        name: "menu",
        title: t("screens.menu"),
        customIcon: ({
          color,
          focused,
          size,
        }: {
          color: ColorValue;
          focused: boolean;
          size: number;
        }) => <MenuTabAvatar size={size} color={color} focused={focused} />,
        onLongPress: () => actionSheetRef.current?.show(),
      },
    ];
    return isRTL ? [...tabs].reverse() : tabs;
  }, [t]);

  const actionSheetRef = React.useRef<ActionSheetRef>(null);

  const withHaptic = (onPress?: BottomTabBarButtonProps["onPress"]) => {
    return async (e: GestureResponderEvent) => {
      await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
      onPress?.(
        e as unknown as React.MouseEvent<HTMLAnchorElement, MouseEvent>,
      );
    };
  };

  return (
    <>
      <Tabs
        screenOptions={{
          headerShown: false,
          sceneStyle: {
            flex: 1,
            backgroundColor: "transparent",
          },
          tabBarShowLabel: true,
          tabBarLabelPosition: isLandscape ? "beside-icon" : "below-icon",
          tabBarActiveTintColor: palette.primary,
          tabBarInactiveTintColor: palette.foreground,
          tabBarStyle: {
            borderTopEndRadius: isLandscape ? 16 : 28,
            borderTopStartRadius: isLandscape ? 16 : 28,
            paddingTop: topPadding,
            paddingBottom: bottomPadding,
            paddingLeft: Math.max(insets.left, 12),
            paddingRight: Math.max(insets.right, 12),
            backgroundColor: hasBackground
              ? hslToHex(palette.card, 0.4)
              : palette.card,
            borderColor: palette.border,
            borderTopWidth: 0,
            height: (isLandscape ? 44 : 66) + bottomHeightExtra,
          },
          tabBarLabelStyle: {
            fontSize: 11,
            fontWeight: "700",
            marginLeft: isLandscape ? 6 : 0,
            marginTop: 0,
          },
        }}
      >
        {orderedTabs.map((tab) => (
          <Tabs.Screen
            key={tab.name}
            name={tab.name}
            options={{
              title: tab.title,
              tabBarButton: (props) => (
                <VibratingTabButton {...props} isLandscape={isLandscape} />
              ),
              tabBarIcon: tab.customIcon
                ? ({ color, focused }) =>
                    tab.customIcon!({
                      color,
                      focused,
                      size: isLandscape ? 22 : 28,
                    })
                : tab.icon
                  ? ({ color, focused }) => (
                      <Icon
                        as={tab.icon as LucideIcon}
                        size={
                          isLandscape ? (focused ? 20 : 18) : focused ? 26 : 23
                        }
                        color={color}
                      />
                    )
                  : undefined,
            }}
          />
        ))}
      </Tabs>
      <ProfileQuickMenuActionSheet ref={actionSheetRef} />
    </>
  );
}
