import React from "react";
import { type ActionSheetRef } from "react-native-actions-sheet";
import { AppActionSheet } from "@softsurgery/mobile-components";
import { View } from "react-native";
import { Text } from "@softsurgery/mobile-ui";
import { Button } from "@softsurgery/mobile-ui";
import { Icon } from "@softsurgery/mobile-ui";
import { Trash2 } from "lucide-react-native";
import { useColorPalette, useScreenOrientation } from "@softsurgery/mobile-hooks";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useTranslation } from "i18n";

interface DeletExperienceActionSheetProps {
  onConfirm: () => void;
  onClose: () => void;
  isPending: boolean;
}

export const DeleteExperienceActionSheet = React.forwardRef<
  ActionSheetRef,
  DeletExperienceActionSheetProps
>(({ onConfirm, onClose, isPending }, ref) => {
  const { t } = useTranslation("menu");
  const { palette } = useColorPalette();
  const { isLandscape } = useScreenOrientation();
  const insets = useSafeAreaInsets();

  return (
    <AppActionSheet
      ref={ref}
      gestureEnabled
      statusBarTranslucent
      defaultOverlayOpacity={0.45}
      containerStyle={{
        backgroundColor: palette.background,
        borderTopLeftRadius: 24,
        borderTopRightRadius: 24,
        paddingHorizontal: 16,
        paddingTop: 12,
        paddingBottom: Math.max(insets.bottom, isLandscape ? 16 : 32),
      }}
    >
      <View>
        <View className="p-4">
          <View className="flex-row items-center justify-between mb-2">
            <View className="flex-row items-center gap-2">
              <Icon as={Trash2} size={20} />
              <Text variant="large" className="text-foreground">
                {t("experience.delete.title")}
              </Text>
            </View>
          </View>

          <Text className="mt-1 mb-4 text-sm text-muted-foreground">
            {t("experience.delete.message")}
          </Text>

          <View className="flex-row items-center gap-2 mt-2">
            <Button
              onPress={onConfirm}
              className="w-1/2"
              size="sm"
              disabled={isPending}
              variant="destructive"
            >
              <Text className="text-base font-semibold">
                {t("experience.delete.actions.confirm")}
              </Text>
            </Button>
            <Button
              className="w-1/2"
              size="sm"
              variant="outline"
              onPress={onClose}
              disabled={isPending}
            >
              <Text>{t("experience.delete.actions.cancel")}</Text>
            </Button>
          </View>
        </View>
      </View>
    </AppActionSheet>
  );
});

DeleteExperienceActionSheet.displayName = "DeleteExperienceActionSheet";
