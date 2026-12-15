import React from "react";
import { useWindowDimensions, View } from "react-native";
import { cn } from "@softsurgery/lib";
import { RequestsList } from "./RequestList";
import { StableSafeAreaView } from "@softsurgery/mobile-components";
import { ApplicationHeader } from "@softsurgery/mobile-components";
import { TabView, TabBar } from "react-native-tab-view";
import { useColorPalette, useScreenOrientation } from "@softsurgery/mobile-hooks";
import { AppHeaderBack } from "@softsurgery/mobile-components";

type TabType = "incoming" | "outgoing";

interface RequestsProps {
  className?: string;
  initialTab?: TabType;
  onTabChange?: (tab: TabType) => void;
}

export const Requests = ({
  className,
  initialTab = "incoming",
  onTabChange,
}: RequestsProps) => {
  const { palette } = useColorPalette();
  const { isLandscape } = useScreenOrientation();
  const layout = useWindowDimensions();
  const [tabIndex, setTabIndex] = React.useState(
    initialTab === "outgoing" ? 1 : 0,
  );

  const routes = React.useMemo(
    () => [
      { key: "incoming", title: "Incoming Candidates" },
      { key: "outgoing", title: "Sent Applications" },
    ],
    [],
  );

  const tabOptions = React.useMemo(
    () => ({
      incoming: {
        labelText: "Incoming Candidates",
        labelStyle: {
          fontSize: 13,
          fontWeight: "700" as const,
          textTransform: "none" as const,
        },
      },
      outgoing: {
        labelText: "Sent Applications",
        labelStyle: {
          fontSize: 13,
          fontWeight: "700" as const,
          textTransform: "none" as const,
        },
      },
    }),
    [],
  );

  const handleIndexChange = React.useCallback(
    (index: number) => {
      setTabIndex(index);
      const key = routes[index]?.key as TabType | undefined;
      if (key) onTabChange?.(key);
    },
    [onTabChange, routes],
  );

  const renderScene = React.useCallback(
    ({ route }: { route: { key: string } }) => {
      switch (route.key) {
        case "incoming":
          return <RequestsList className="mx-3 my-2" variant="incoming" />;
        case "outgoing":
          return <RequestsList className="mx-3 my-2" variant="outgoing" />;
        default:
          return null;
      }
    },
    [],
  );

  return (
    <StableSafeAreaView className={cn("flex-1 bg-card", className)}>
      <ApplicationHeader
        classNames={{
          wrapper: "border-b border-border/50 pb-2.5 bg-transparent",
        }}
        title="Job Requests"
        titleVariant="large"
        reverse
        shortcuts={[
          {
            key: "back",
            render: <AppHeaderBack />,
          },
        ]}
      />

      <View className="flex-1 bg-background">
        <TabView
          navigationState={{ index: tabIndex, routes }}
          renderScene={renderScene}
          onIndexChange={handleIndexChange}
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
              activeColor={palette?.primary}
              inactiveColor={palette?.mutedForeground}
              indicatorStyle={{
                backgroundColor: palette?.primary,
                height: 3,
                borderRadius: 3,
              }}
              style={{
                backgroundColor: "transparent",
                elevation: 0,
                shadowOpacity: 0,
                borderBottomWidth: 1,
                borderBottomColor: palette?.border,
              }}
              pressColor="transparent"
            />
          )}
        />
      </View>
    </StableSafeAreaView>
  );
};
