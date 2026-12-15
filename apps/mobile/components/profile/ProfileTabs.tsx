import React from "react";
import { useTranslation } from "i18n";
import { TabView, TabBar } from "react-native-tab-view";
import {
  NativeScrollEvent,
  NativeSyntheticEvent,
  useWindowDimensions,
} from "react-native";
import {
  ResponseEducationDto,
  ResponseExperienceDto,
  ResponseRefParamDto,
  ResponseUserDto,
} from "@/types";
import { useColorPalette, hslToHex, useRTL, useScreenOrientation } from "@softsurgery/mobile-hooks";
import { AboutTab } from "./sections/AboutTab";
import { JobsTab } from "./sections/JobsTab";
import { CareerTab } from "./sections/CareerTab";
import { SnippetsTab } from "./sections/SnippetTab";

interface ProfileTabsProps {
  user: ResponseUserDto | null;
  currentUser?: ResponseUserDto | null;
  onRefresh?: () => void;
  refreshing?: boolean;
  experiences?: ResponseExperienceDto[];
  educations?: ResponseEducationDto[];
  skills?: ResponseRefParamDto[];
  userSkills?: number[];
  handleScroll?: (e: NativeSyntheticEvent<NativeScrollEvent>) => void;
  scrollRef?: React.RefObject<any>;
  scrollToTop?: () => void;
  initialWidth?: number;
}

export const ProfileTabs = ({
  user,
  currentUser,
  onRefresh,
  refreshing,
  experiences,
  educations,
  skills,
  userSkills,
  handleScroll,
  scrollRef,
  scrollToTop,
  initialWidth,
}: ProfileTabsProps) => {
  const { palette } = useColorPalette();
  const { t } = useTranslation("menu");
  const isRTL = useRTL();
  const { isLandscape } = useScreenOrientation();
  const layout = useWindowDimensions();
  const [tabIndex, setTabIndex] = React.useState(0);

  const showJobsTab = currentUser?.id !== user?.id;

  const routes = React.useMemo(() => {
    const base = [
      { key: "about", title: t("menu.tabs.about.title") },
      ...(showJobsTab ? [{ key: "jobs", title: "Jobs" }] : []),
      { key: "career", title: t("menu.tabs.career.title") },
      { key: "gallery", title: t("menu.tabs.gallery.title") },
    ];
    return isRTL ? [...base].reverse() : base;
  }, [isRTL, showJobsTab, t]);

  const tabOptions = React.useMemo(() => {
    const labelStyle = {
      fontSize: isLandscape ? 12 : 13,
      fontWeight: "600" as const,
      textTransform: "none" as const,
    };
    return {
      about: { labelText: t("menu.tabs.about.title"), labelStyle },
      jobs: { labelText: "Jobs", labelStyle },
      career: { labelText: t("menu.tabs.career.title"), labelStyle },
      gallery: { labelText: t("menu.tabs.gallery.title"), labelStyle },
    };
  }, [t]);

  const handleIndexChange = React.useCallback(
    (index: number) => {
      setTabIndex(index);
      scrollToTop?.();
    },
    [scrollToTop],
  );

  const renderScene = React.useCallback(
    ({ route }: { route: { key: string } }) => {
      switch (route.key) {
        case "about":
          return (
            <AboutTab
              user={user}
              onRefresh={onRefresh}
              refreshing={refreshing}
              onScroll={handleScroll}
              scrollRef={scrollRef}
            />
          );
        case "jobs":
          return showJobsTab ? (
            <JobsTab
              user={user}
              onRefresh={onRefresh}
              refreshing={refreshing}
              onScroll={handleScroll}
              scrollRef={scrollRef}
            />
          ) : null;
        case "career":
          return (
            <CareerTab
              onRefresh={onRefresh}
              userId={user?.id}
              editable={currentUser?.id === user?.id}
              refreshing={refreshing}
              experiences={experiences}
              educations={educations}
              skills={skills}
              userSkills={userSkills}
              onScroll={handleScroll}
              scrollRef={scrollRef}
            />
          );
        case "gallery":
          return (
            <SnippetsTab
              onRefresh={onRefresh}
              refreshing={refreshing}
              onScroll={handleScroll}
              scrollRef={scrollRef}
            />
          );
        default:
          return null;
      }
    },
    [
      currentUser?.id,
      educations,
      experiences,
      handleScroll,
      onRefresh,
      refreshing,
      scrollRef,
      showJobsTab,
      skills,
      user,
      userSkills,
    ],
  );

  return (
    <TabView
      navigationState={{
        index: Math.min(tabIndex, routes.length - 1),
        routes,
      }}
      renderScene={renderScene}
      onIndexChange={handleIndexChange}
      initialLayout={{ width: initialWidth ?? layout.width }}
      renderTabBar={(props) => (
        <TabBar
          key={isLandscape ? "landscape" : "portrait"}
          {...props}
          scrollEnabled={false}
          options={tabOptions}
          tabStyle={{
            flex: 1,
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
          onTabPress={() => scrollToTop?.()}
          pressColor="transparent"
        />
      )}
    />
  );
};
