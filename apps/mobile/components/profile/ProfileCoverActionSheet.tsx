import React from "react";
import { type ActionSheetRef } from "react-native-actions-sheet";
import { AppActionSheet } from "@softsurgery/mobile-components";
import { THEME } from "@/lib/theme";
import { useColorScheme } from "nativewind";
import { Image, View } from "react-native";
import type { ImageSourcePropType } from "react-native";
import { Text } from "@softsurgery/mobile-ui";
import { Button } from "@softsurgery/mobile-ui";
import { Icon } from "@softsurgery/mobile-ui";
import { Image as ImageIcon } from "lucide-react-native";
import { useTranslation } from "i18n";

interface ProfileCoverActionSheetProps {
  onConfirm: () => void;
  onPickImage: () => void;
  onClose: () => void;
  coverPreviewSource?: ImageSourcePropType;
  canConfirm: boolean;
  isPending: boolean;
}

export const ProfileCoverActionSheet = React.forwardRef<
  ActionSheetRef,
  ProfileCoverActionSheetProps
>(
  (
    {
      onConfirm,
      onPickImage,
      onClose,
      isPending,
      canConfirm,
      coverPreviewSource,
    },
    ref,
  ) => {
    const { t } = useTranslation("menu");
    const { colorScheme } = useColorScheme();
    const isDarkColorScheme = colorScheme === "dark";

    return (
      <AppActionSheet
        ref={ref}
        gestureEnabled
        statusBarTranslucent
        defaultOverlayOpacity={0.45}
        containerStyle={{
          backgroundColor: isDarkColorScheme
            ? THEME.dark.background
            : THEME.light.background,
          borderTopLeftRadius: 24,
          borderTopRightRadius: 24,
          paddingHorizontal: 16,
          paddingTop: 12,
          paddingBottom: 32,
        }}
      >
        <View className="p-4">
          <View className="flex-row items-center justify-between mb-4">
            <Text variant="large" className="text-foreground">
              {t("menu.actions.updateCover")}
            </Text>
          </View>

          <Image
            source={
              coverPreviewSource
                ? coverPreviewSource
                : require("@/assets/images/reborn.png")
            }
            className="w-full h-48 rounded-xl opacity-80"
            resizeMode="cover"
          />

          <View className="flex-row items-center gap-2">
            <Button
              size="sm"
              variant="outline"
              className="flex-1 flex-row gap-2"
              onPress={onPickImage}
              disabled={isPending}
            >
              <Icon as={ImageIcon} size={16} />
              <Text>{t("menu.actions.chooseImage")}</Text>
            </Button>
            <Button
              size="sm"
              className="flex-1"
              onPress={onConfirm}
              disabled={!canConfirm || isPending}
            >
              <Text>{t("menu.actions.confirm")}</Text>
            </Button>
          </View>

          <Button
            size="sm"
            variant="ghost"
            className="mt-2"
            onPress={onClose}
            disabled={isPending}
          >
            <Text>{t("menu.actions.cancel")}</Text>
          </Button>
        </View>
      </AppActionSheet>
    );
  },
);
