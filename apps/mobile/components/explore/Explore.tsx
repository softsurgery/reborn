import React from "react";
import { useWindowDimensions } from "react-native";
import Animated, {
  useAnimatedStyle,
  withTiming,
} from "react-native-reanimated";
import { useDebounce } from "@softsurgery/lib";
import { ExploreCommon } from "./ExploreCommon";
import { ExploreFollowing } from "./ExploreFollowing";
import { cn } from "@softsurgery/lib";
import { StableSafeAreaView } from "@softsurgery/mobile-components";
import { ApplicationHeader } from "@softsurgery/mobile-components";
import { ArrowDownNarrowWide, Bell, Search } from "lucide-react-native";
import { router } from "expo-router";
import { useTranslation } from "i18n";
import { TabView, TabBar } from "react-native-tab-view";
import { useScrollableElement } from "@/hooks/useScrollableElement";
import { useColorPalette, hslToHex, useScreenOrientation } from "@softsurgery/mobile-hooks";
import { ResponseJobDto } from "@/types";
import { JobPreviewModal } from "../jobs/JobPreviewModal";
import { useNotificationContext } from "@softsurgery/notification-materials/mobile";

interface ExploreProps {
  className?: string;
}

export const Explore = ({ className }: ExploreProps) => {
  const { palette } = useColorPalette();
  const { isLandscape } = useScreenOrientation();
  const { t } = useTranslation("common");
  const layout = useWindowDimensions();
  const [tabIndex, setTabIndex] = React.useState(0);
  const [search] = React.useState("");
  const [previewJob, setPreviewJob] = React.useState<ResponseJobDto | null>(
    null,
  );

  const isPreviewing = !!previewJob;

  const animatedExploreBlurStyle = useAnimatedStyle(() => {
    return {
      opacity: withTiming(isPreviewing ? 0.35 : 1, {
        duration: 250,
      }),
    };
  }, [isPreviewing]);

  const { count } = useNotificationContext();

  const { value: debouncedSearchTerm, loading: searching } =
    useDebounce<string>(search, 1000);

  const { animatedHeaderStyle, contentAnimatedStyle, handleScroll } =
    useScrollableElement({
      duration: 250,
      deltaThreshold: 40,
      checkScrollable: true,
    });

  const routes = React.useMemo(
    () => [
      { key: "recent", title: "Recent" },
      { key: "following", title: "Following" },
    ],
    [],
  );

  const tabOptions = React.useMemo(() => {
    const labelStyle = {
      fontSize: 13,
      fontWeight: "600" as const,
      textTransform: "none" as const,
    };
    return {
      recent: { labelText: "Recent", labelStyle },
      following: { labelText: "Following", labelStyle },
    };
  }, []);

  const renderScene = React.useCallback(
    ({ route }: { route: { key: string } }) => {
      switch (route.key) {
        case "recent":
          return (
            <ExploreCommon
              className="px-3"
              search={debouncedSearchTerm}
              searching={searching}
              handleScroll={handleScroll}
              onPreviewJobChange={setPreviewJob}
              isPreviewing={isPreviewing}
            />
          );
        case "following":
          return (
            <ExploreFollowing
              className="px-3"
              search={debouncedSearchTerm}
              searching={searching}
              handleScroll={handleScroll}
              onPreviewJobChange={setPreviewJob}
              isPreviewing={isPreviewing}
            />
          );
        default:
          return null;
      }
    },
    [debouncedSearchTerm, handleScroll, isPreviewing, searching],
  );

  return (
    <StableSafeAreaView className={cn("flex flex-1 flex-col", className)}>
      <Animated.View
        pointerEvents={isPreviewing ? "none" : "auto"}
        style={[animatedHeaderStyle, animatedExploreBlurStyle]}
      >
        <ApplicationHeader
          title={t("screens.explore")}
          shortcuts={[
            {
              key: "search",
              icon: Search,
              onPress: () => router.push("/main/explore/job-search"),
            },
            {
              key: "filters",
              icon: ArrowDownNarrowWide,
              onPress: () => router.push("/main/explore/job-filters"),
            },
            {
              key: "notifications",
              icon: Bell,
              onPress: () => {
                router.push("/main/notifications");
              },
              badgeText: count > 0 ? `${count}` : undefined,
            },
          ]}
        />
      </Animated.View>

      <Animated.View
        pointerEvents={isPreviewing ? "none" : "auto"}
        className="flex-1"
        style={[contentAnimatedStyle, animatedExploreBlurStyle]}
      >
        <TabView
          navigationState={{ index: tabIndex, routes }}
          renderScene={renderScene}
          onIndexChange={setTabIndex}
          initialLayout={{ width: layout.width }}
          swipeEnabled={!isPreviewing}
          renderTabBar={(props) => (
            <TabBar
              key={isLandscape ? "landscape" : "portrait"}
              {...props}
              scrollEnabled={false}
              options={tabOptions}
              tabStyle={{
                paddingVertical: isLandscape ? 4 : 8,
              }}
              activeColor={palette.foreground}
              inactiveColor={palette.mutedForeground}
              indicatorStyle={{
                backgroundColor: hslToHex(palette.primary),
                height: 2,
                borderRadius: 2,
              }}
              style={{
                backgroundColor: "transparent",
                elevation: 0,
                shadowOpacity: 0,
                borderBottomWidth: 1,
                borderBottomColor: palette.border,
              }}
              pressColor="transparent"
            />
          )}
        />
      </Animated.View>

      <JobPreviewModal
        visible={!!previewJob}
        job={previewJob}
        onClose={() => setPreviewJob(null)}
      />
    </StableSafeAreaView>
  );
};
