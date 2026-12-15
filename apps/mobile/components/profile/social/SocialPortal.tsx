import React from "react";
import { useWindowDimensions, View } from "react-native";
import { router, useLocalSearchParams } from "expo-router";
import { TabView, TabBar } from "react-native-tab-view";
import { ChevronLeft } from "lucide-react-native";
import { ApplicationHeader } from "@softsurgery/mobile-components";
import { StableSafeAreaView } from "@softsurgery/mobile-components";
import { cn } from "@softsurgery/lib";
import { FollowingTab } from "./FollowingTab";
import { FollowersTab } from "./FollowersTab";
import { useColorPalette, useScreenOrientation } from "@softsurgery/mobile-hooks";
import { useTranslation } from "i18n";

interface SocialPortalProps {
  className?: string;
}

export const SocialPortal = ({ className }: SocialPortalProps) => {
  const { t } = useTranslation("menu");
  const { palette } = useColorPalette();
  const { isLandscape } = useScreenOrientation();
  const layout = useWindowDimensions();
  const { id, tab } = useLocalSearchParams();

  const [tabIndex, setTabIndex] = React.useState(
    tab === "followers" ? 1 : 0,
  );

  const routes = React.useMemo(
    () => [
      { key: "following", title: t("menu.social.following") },
      { key: "followers", title: t("menu.social.followers") },
    ],
    [t],
  );

  const tabOptions = React.useMemo(() => {
    const labelStyle = {
      fontSize: 12,
      fontWeight: "600" as const,
      textTransform: "none" as const,
    };
    return {
      following: { labelText: t("menu.social.following"), labelStyle },
      followers: { labelText: t("menu.social.followers"), labelStyle },
    };
  }, [t]);

  const renderScene = React.useCallback(
    ({ route }: { route: { key: string } }) => {
      switch (route.key) {
        case "following":
          return <FollowingTab profileId={id as string} />;
        case "followers":
          return <FollowersTab profileId={id as string} />;
        default:
          return null;
      }
    },
    [id],
  );

  return (
    <StableSafeAreaView className={cn("flex-1 bg-card", className)}>
      <ApplicationHeader
        classNames={{ wrapper: "border-b border-border pb-2" }}
        title={t("menu.social.title")}
        titleVariant="large"
        reverse
        shortcuts={[
          { key: "back", icon: ChevronLeft, onPress: () => router.back() },
        ]}
      />

      <View className="flex-1 bg-background">
        <TabView
          navigationState={{ index: tabIndex, routes }}
          renderScene={renderScene}
          onIndexChange={setTabIndex}
          initialLayout={{ width: layout.width }}
          renderTabBar={(props) => (
            <TabBar
              key={isLandscape ? "landscape" : "portrait"}
              {...props}
              scrollEnabled={false}
              options={tabOptions}
              tabStyle={{
                paddingVertical: isLandscape ? 4 : 8,
              }}
              indicatorStyle={{
                backgroundColor: palette?.primary,
              }}
              style={{ backgroundColor: "transparent" }}
              pressColor="transparent"
            />
          )}
        />
      </View>
    </StableSafeAreaView>
  );
};
