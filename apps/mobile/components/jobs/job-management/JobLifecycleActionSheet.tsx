import React from "react";
import { type ActionSheetRef } from "react-native-actions-sheet";
import { AppActionSheet } from "@softsurgery/mobile-components";
import { View } from "react-native";
import { Text } from "@softsurgery/mobile-ui";
import { Button } from "@softsurgery/mobile-ui";
import { Icon } from "@softsurgery/mobile-ui";
import { LucideIcon } from "lucide-react-native";
import { useColorPalette } from "@softsurgery/mobile-hooks";
import { useTranslation } from "i18n";

interface JobLifecycleActionSheetProps {
  title: string;
  description: string;
  IconComp: LucideIcon;
  destructive?: boolean;
  onConfirm: () => void;
  onClose: () => void;
  isPending: boolean;
}

export const JobLifecycleActionSheet = React.forwardRef<
  ActionSheetRef,
  JobLifecycleActionSheetProps
>(
  (
    { title, description, IconComp, destructive, onConfirm, onClose, isPending },
    ref,
  ) => {
    const { palette } = useColorPalette();
    const { t } = useTranslation("jobs");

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
          paddingBottom: 32,
        }}
      >
        <View className="p-4">
          <View className="flex-row items-center gap-2 mb-2">
            <Icon as={IconComp} size={20} className="text-foreground" />
            <Text variant="large" className="text-foreground">
              {title}
            </Text>
          </View>

          <Text className="mt-1 mb-4 text-sm text-muted-foreground">
            {description}
          </Text>

          <View className="flex-row items-center gap-2 mt-2">
            <Button
              onPress={onConfirm}
              className="w-1/2"
              size="sm"
              variant={destructive ? "destructive" : "default"}
              disabled={isPending}
            >
              <Text className="text-base font-semibold">
                {t("management.common.confirm")}
              </Text>
            </Button>
            <Button
              className="w-1/2"
              size="sm"
              variant="outline"
              onPress={onClose}
              disabled={isPending}
            >
              <Text>{t("management.common.cancel")}</Text>
            </Button>
          </View>
        </View>
      </AppActionSheet>
    );
  },
);

JobLifecycleActionSheet.displayName = "JobLifecycleActionSheet";
