import React from "react";
import { View } from "react-native";
import { Text } from "@softsurgery/mobile-ui";
import { Button } from "@softsurgery/mobile-ui";
import { CopyX } from "lucide-react-native";
import { Icon } from "@softsurgery/mobile-ui";
import { type ActionSheetRef } from "react-native-actions-sheet";
import { AppActionSheet } from "@softsurgery/mobile-components";
import { useColorScheme } from "nativewind";
import { THEME } from "@/lib/theme";

interface CancelApplicationActionSheetProps {
  onConfirm: () => void;
  isPending: boolean;
}

export const CancelApplicationActionSheet = React.forwardRef<
  ActionSheetRef,
  CancelApplicationActionSheetProps
>(({ onConfirm, isPending }, ref) => {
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
        <View className="flex flex-row items-center gap-2 mb-2">
          <Icon as={CopyX} size={24} />
          <Text variant="large" className="text-foreground">
            Cancel Application
          </Text>
        </View>

        <Text className="mt-1 mb-4 text-sm text-muted-foreground">
          Are you sure you want to cancel your application? The client will no
          longer see you as a candidate.
        </Text>

        <View className="flex flex-row items-center gap-2 mt-4">
          <Button
            onPress={() => {
              onConfirm();
              // @ts-ignore
              ref?.current?.hide();
            }}
            className="w-1/2"
            size="sm"
            disabled={isPending}
            variant="destructive"
          >
            <Text className="text-base font-semibold">Confirm</Text>
          </Button>
          <Button
            className="w-1/2"
            size="sm"
            variant="outline"
            onPress={() => {
              // @ts-ignore
              ref?.current?.hide();
            }}
          >
            <Text>Cancel</Text>
          </Button>
        </View>
      </View>
    </AppActionSheet>
  );
});
