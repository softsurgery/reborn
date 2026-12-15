import React from "react";
import { type ActionSheetRef } from "react-native-actions-sheet";
import { AppActionSheet } from "@softsurgery/mobile-components";
import { ActivityIndicator, View } from "react-native";
import { Text } from "@softsurgery/mobile-ui";
import { Button } from "@softsurgery/mobile-ui";
import { Icon } from "@softsurgery/mobile-ui";
import { CopyX } from "lucide-react-native";
import { useColorPalette } from "@softsurgery/mobile-hooks";
import { ResponseJobRequestDto } from "@/types";
import { identifyUser } from "@softsurgery/lib";

interface DeclineJobRequestActionSheetProps {
  request: ResponseJobRequestDto;
  onConfirm: () => void;
  onClose: () => void;
  isPending: boolean;
}

export const DeclineJobRequestActionSheet = React.forwardRef<
  ActionSheetRef,
  DeclineJobRequestActionSheetProps
>(({ request, onConfirm, onClose, isPending }, ref) => {
  const { palette } = useColorPalette();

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
        paddingHorizontal: 20,
        paddingTop: 16,
        paddingBottom: 32,
      }}
    >
      <View className="gap-4">
        <View className="flex flex-row items-center gap-3">
          <View className="w-10 h-10 rounded-full bg-destructive/10 items-center justify-center">
            <Icon as={CopyX} size={20} className="text-destructive" />
          </View>
          <Text className="text-lg font-extrabold text-foreground">
            Decline Application
          </Text>
        </View>

        <Text className="text-xs text-muted-foreground leading-relaxed">
          Are you sure you want to decline this application from{" "}
          <Text className="font-bold text-foreground">
            {identifyUser(request.user)}
          </Text>
          ?
        </Text>

        <View className="flex flex-row items-center gap-3 pt-2">
          <Button
            size="lg"
            variant="destructive"
            className="flex flex-1 items-center justify-center rounded-2xl h-12"
            onPress={onConfirm}
            disabled={isPending}
          >
            {isPending ? (
              <ActivityIndicator size="small" color="#ffffff" />
            ) : (
              <Text className="font-bold text-sm text-destructive-foreground">
                Confirm Decline
              </Text>
            )}
          </Button>

          <Button
            size="lg"
            variant="outline"
            className="flex flex-1 items-center justify-center rounded-2xl h-12"
            onPress={onClose}
            disabled={isPending}
          >
            <Text className="font-bold text-sm">Cancel</Text>
          </Button>
        </View>
      </View>
    </AppActionSheet>
  );
});

DeclineJobRequestActionSheet.displayName = "DeclineJobRequestActionSheet";
