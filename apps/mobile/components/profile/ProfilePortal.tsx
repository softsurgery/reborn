import React from "react";
import { Bell, FlaskConical, Settings } from "lucide-react-native";
import { ApplicationHeader } from "@softsurgery/mobile-components";
import { router } from "expo-router";
import { StableSafeAreaView } from "@softsurgery/mobile-components";
import { cn } from "@softsurgery/lib";
import { useTranslation } from "i18n";
import { View } from "react-native";
import { InspectBaseProfile } from "./BaseProfile";
import {
  useColorPalette,
  hslToHex,
  useScreenOrientation,
} from "@softsurgery/mobile-hooks";
import { useNotificationContext } from "@softsurgery/notification-materials/mobile";
import { useCurrentUser } from "@softsurgery/um";

interface ProfilePortalProps {
  className?: string;
}

export const ProfilePortal = ({ className }: ProfilePortalProps) => {
  const { palette } = useColorPalette();
  const { isLandscape } = useScreenOrientation();
  const { t } = useTranslation("common");
  const { currentUser } = useCurrentUser();

  const { count } = useNotificationContext();

  return (
    <View className={cn("flex-1", className)}>
      <InspectBaseProfile
        id={currentUser?.id as string}
        coverExtra={
          <StableSafeAreaView
            edges={isLandscape ? ["left"] : ["left", "right"]}
            className="absolute top-0 left-0 right-0 z-30"
            pointerEvents="box-none"
          >
            <ApplicationHeader
              title={t("screens.menu")}
              classNames={{
                title: "text-foreground",
              }}
              shortcuts={[
                {
                  key: "settings",
                  icon: Settings,
                  color: hslToHex(palette.foreground),
                  onPress: () => router.push("/main/settings"),
                },
                {
                  key: "notifications",
                  icon: Bell,
                  color: hslToHex(palette.foreground),
                  onPress: () => {
                    router.push("/main/notifications");
                  },
                  badgeText: count > 0 ? `${count}` : undefined,
                },
                ...(__DEV__
                  ? [
                      {
                        key: "flask",
                        color: hslToHex(palette.foreground),
                        icon: FlaskConical,
                        onPress: () => router.push("/main/test"),
                      },
                    ]
                  : []),
              ]}
            />
          </StableSafeAreaView>
        }
      />
    </View>
  );
};
