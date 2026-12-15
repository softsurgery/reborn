import React from "react";
import { ApplicationHeader } from "@softsurgery/mobile-components";
import { Loader } from "@softsurgery/mobile-components";
import { StableSafeAreaView } from "@softsurgery/mobile-components";
import { useJob } from "@/hooks/content/job/useJob";
import { cn } from "@softsurgery/lib";
import { TabView, TabBar } from "react-native-tab-view";
import { useWindowDimensions, View } from "react-native";
import { JobStatistics } from "./JobStatistics";
import { JobActions } from "./JobActions";
import { JobLifecyclePortal } from "./JobLifecyclePortal";
import { JobWorkPortal } from "./JobWorkPortal";
import { hslToHex, useColorPalette, useScreenOrientation } from "@softsurgery/mobile-hooks";
import { AppHeaderBack } from "@softsurgery/mobile-components";
import { RequestsList } from "@/components/jobs/requests/RequestList";
import { useTranslation } from "i18n";
import { useCurrentUser } from "@/hooks/content/user/useCurrentUser";
import { getJobLifecycleRole } from "@/lib/job-lifecycle";

interface JobManagementInstanceProps {
  id: string;
  className?: string;
}

export const JobManagementInstance = ({
  id,
  className,
}: JobManagementInstanceProps) => {
  const { palette } = useColorPalette();
  const { isLandscape } = useScreenOrientation();
  const { t } = useTranslation("jobs");
  const layout = useWindowDimensions();
  const [tabIndex, setTabIndex] = React.useState(0);
  const { currentUser, isCurrentUserPending } = useCurrentUser();
  const { job, isJobPending } = useJob({
    id,
    join: ["postedBy", "worker"],
  });

  const role = getJobLifecycleRole({
    userId: currentUser?.id,
    postedById: job?.postedById ?? job?.postedBy?.id,
    workerId: job?.workerId,
  });
  const isOwner = role === "client";

  const routes = React.useMemo(
    () => [
      { key: "progress", title: t("management.tabs.progress") },
      ...(isOwner
        ? [
            { key: "career", title: t("management.tabs.statistics") },
            { key: "requests", title: t("management.tabs.requests") },
            { key: "gallery", title: t("management.tabs.actions") },
          ]
        : []),
    ],
    [isOwner, t],
  );

  const tabOptions = React.useMemo(() => {
    const labelStyle = {
      fontSize: 12,
      fontWeight: "600" as const,
      textTransform: "none" as const,
    };
    return {
      progress: { labelText: t("management.tabs.progress"), labelStyle },
      career: { labelText: t("management.tabs.statistics"), labelStyle },
      requests: { labelText: t("management.tabs.requests"), labelStyle },
      gallery: { labelText: t("management.tabs.actions"), labelStyle },
    };
  }, [t]);

  const renderScene = React.useCallback(
    ({ route }: { route: { key: string } }) => {
      switch (route.key) {
        case "progress":
          return <JobLifecyclePortal id={id} />;
        case "career":
          return isOwner ? <JobStatistics jobId={id} /> : null;
        case "requests":
          return isOwner ? (
            <RequestsList
              variant="incoming"
              jobId={id}
              className="pt-2 mx-4"
              embedded
            />
          ) : null;
        case "gallery":
          return isOwner ? <JobActions id={id} className="p-2" /> : null;
        default:
          return null;
      }
    },
    [id, isOwner],
  );

  if (isJobPending || isCurrentUserPending)
    return <Loader className="flex-1 justify-center items-center" />;

  if (role === "worker") {
    return (
      <StableSafeAreaView className={cn("flex flex-1 bg-card", className)}>
        <ApplicationHeader
          classNames={{ wrapper: "border-b border-border pb-2" }}
          title={job?.title || t("management.work.title")}
          titleVariant="large"
          reverse
          shortcuts={[
            {
              key: "back",
              render: <AppHeaderBack />,
            },
          ]}
        />
        <JobWorkPortal id={id} />
      </StableSafeAreaView>
    );
  }

  return (
    <StableSafeAreaView className={cn("flex flex-1 bg-card", className)}>
      <ApplicationHeader
        classNames={{ wrapper: "border-b border-border pb-2" }}
        title={job?.title || t("management.title")}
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
          navigationState={{
            index: Math.min(tabIndex, routes.length - 1),
            routes,
          }}
          renderScene={renderScene}
          onIndexChange={setTabIndex}
          initialLayout={{ width: layout.width }}
          renderTabBar={(props) => (
            <TabBar
              key={isLandscape ? "landscape" : "portrait"}
              {...props}
              scrollEnabled={isOwner}
              options={tabOptions}
              tabStyle={{
                paddingVertical: isLandscape ? 4 : 8,
              }}
              activeColor={hslToHex(palette.foreground)}
              inactiveColor={hslToHex(palette.mutedForeground)}
              indicatorStyle={{ backgroundColor: palette.primary }}
              style={{ backgroundColor: "transparent" }}
              pressColor="transparent"
            />
          )}
        />
      </View>
    </StableSafeAreaView>
  );
};
