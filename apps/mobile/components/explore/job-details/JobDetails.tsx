import {
  useColorPalette,
  useScreenOrientation,
} from "@softsurgery/mobile-hooks";
import React from "react";
import {
  NativeScrollEvent,
  NativeSyntheticEvent,
  RefreshControl,
  ScrollView,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { router } from "expo-router";
import { Text } from "@softsurgery/mobile-ui";
import { Button } from "@softsurgery/mobile-ui";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "@/api";
import { identifyUser } from "@softsurgery/um";
import { cn } from "@softsurgery/lib";
import { JobDetailsSkeleton } from "./JobDetailsSkeleton";
import { ServerErrorResponse } from "@/types";
import { useCurrentUser } from "@softsurgery/um";
import { useIsJobSaved } from "@/hooks/content/job/useIsJobSaved";
import { useJobSaveActions } from "@/hooks/content/job/useJobSaveActions";
import { useJobViewActions } from "@/hooks/content/job/useJobViewActions";
import { JobDetailsTopBar } from "./JobDetailsTopBar";
import { JobHero } from "./JobHero";
import { JobClientInformation } from "./JobClientInformation";
import { JobDetailsBody } from "./JobDetailsBody";
import { type ActionSheetRef } from "react-native-actions-sheet";
import { CancelApplicationActionSheet } from "./CancelApplicationActionSheet";
import { toast } from "sonner-native";
import { useTranslation } from "i18n";
import { getJobLifecycleRole } from "@/lib/job-lifecycle";

interface JobDetailsProps {
  className?: string;
  id: string;
}

export const JobDetails = ({ className, id }: JobDetailsProps) => {
  const { palette } = useColorPalette();
  const { isLandscape } = useScreenOrientation();
  const insets = useSafeAreaInsets();
  const { t } = useTranslation("jobs");
  const { currentUser } = useCurrentUser();

  const queryClient = useQueryClient();

  const cancelSheetRef = React.useRef<ActionSheetRef>(null);

  // load data & metadata *******************************************************************************************************
  const {
    data: jobResp,
    isPending: isJobPending,
    isError: isJobError,
    refetch: refetchJob,
  } = useQuery({
    queryKey: ["job", id],
    queryFn: () =>
      api.job.findById(
        id as string,
        ["uploads", "postedBy", "worker", "currency", "category", "tags"].join(
          ",",
        ),
      ),
    enabled: !!id,
  });

  const job = React.useMemo(() => jobResp ?? null, [jobResp]);

  const { data: jobMetadataResp, refetch: refetchJobMetadata } = useQuery({
    queryKey: ["job-metadata", id],
    queryFn: () => api.job.findMetadataById(id as string),
    enabled: !!id,
    retry: false,
  });

  const jobMetadata = React.useMemo(
    () => jobMetadataResp ?? null,
    [jobMetadataResp],
  );

  // job request *******************************************************************************************************

  const {
    data: isJobRequested,
    isPending: isJobRequestedPending,
    refetch: refetchJobRequested,
  } = useQuery({
    queryKey: ["job-request", id],
    queryFn: async () => {
      try {
        return await api.jobRequest.findRequested(id as string);
      } catch (err) {
        return null;
      }
    },
    enabled: !!id,
    retry: false,
  });

  const { mutate: cancelRequest, isPending: isCancelRequestPending } =
    useMutation({
      mutationFn: () => api.jobRequest.cancel(isJobRequested?.id as number),
      onSuccess: () => {
        refetchJobRequested();
        refetchJobMetadata();
      },
      onError: (error: ServerErrorResponse) => {
        toast.error(error.response?.data.message || "Failed to cancel request");
      },
    });

  // job save  *******************************************************************************************************

  const { isJobSaved } = useIsJobSaved(id as string);

  const { saveJob, isSavePending, unsaveJob, isUnsavePending } =
    useJobSaveActions({
      onSuccess: () => {
        queryClient.invalidateQueries({
          queryKey: ["is-job-saved", id as string],
        });
      },
    });

  const { viewJob } = useJobViewActions({
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["is-job-viewed", id as string],
      });
    },
  });

  React.useEffect(() => {
    if (id) viewJob(id as string);
  }, [id]);

  const handleSave = () => {
    if (isSavePending || isUnsavePending) return;
    if (isJobSaved) unsaveJob(id as string);
    else saveJob(id as string);
  };

  // Echo the title in the bar only once the hero title has scrolled past.
  const [isTitleScrolledAway, setIsTitleScrolledAway] = React.useState(false);

  const [refreshing, setRefreshing] = React.useState(false);

  const onRefresh = React.useCallback(() => {
    setRefreshing(true);
    Promise.all([
      refetchJob(),
      refetchJobMetadata(),
      refetchJobRequested(),
    ]).finally(() => {
      setRefreshing(false);
    });
  }, [refetchJob, refetchJobMetadata, refetchJobRequested]);

  const handleScroll = React.useCallback(
    (e: NativeSyntheticEvent<NativeScrollEvent>) => {
      const scrolledAway = e.nativeEvent.contentOffset.y > 120;
      // Only re-render on the crossing, not on every scroll frame.
      setIsTitleScrolledAway((current) =>
        current === scrolledAway ? current : scrolledAway,
      );
    },
    [],
  );

  if (isJobPending) {
    return (
      <JobDetailsSkeleton
        uploads={job?.uploads?.map((upload) => String(upload.uploadId)) ?? []}
      />
    );
  }

  if (!id || isJobError || !job) {
    return (
      <View className="flex-1 justify-center items-center bg-background px-4">
        <Text className="text-xl font-semibold text-foreground">
          Job not found
        </Text>
        <Button onPress={() => router.back()} className="mt-4">
          Go Back
        </Button>
      </View>
    );
  }

  const isOwner = job.postedBy?.id === currentUser?.id;
  const lifecycleRole = getJobLifecycleRole({
    userId: currentUser?.id,
    postedById: job.postedById ?? job.postedBy?.id,
    workerId: job.workerId,
  });
  const isAssignedWorker = lifecycleRole === "worker";
  const openManageJob = () => {
    router.push({
      pathname: "/main/my-space/manage-job",
      params: { id },
    });
  };

  return (
    <View className={cn("flex-1 bg-background", className)}>
      <JobDetailsTopBar
        title={job?.title}
        showTitle={isTitleScrolledAway}
        handleSave={handleSave}
        isJobSaved={!!isJobSaved}
      />

      <ScrollView
        className={cn("flex-1")}
        contentContainerStyle={{ gap: 12, paddingBottom: 24 }}
        scrollEventThrottle={32}
        onScroll={handleScroll}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor={palette.primary}
            colors={[palette.primary]}
          />
        }
      >
        <JobHero job={job} metadata={jobMetadata} />

        <JobDetailsBody job={job} />

        <JobClientInformation job={job} metadata={jobMetadata} />
      </ScrollView>

      {/* Apply Button */}
      <View
        style={{
          paddingBottom: Math.max(insets.bottom, isLandscape ? 10 : 16),
        }}
        className={cn(
          "px-6 bg-card border-t border-border",
          isLandscape ? "pt-3" : "pt-5",
        )}
      >
        {isAssignedWorker ? (
          <Button className="w-full rounded-xl" onPress={openManageJob}>
            <Text className="font-semibold">
              {t("details.cta.openProgress")}
            </Text>
          </Button>
        ) : !isOwner ? (
          <View className="flex-row items-center gap-2">
            {isJobRequested ? (
              <Button
                className="flex-1 rounded-xl"
                variant="outline"
                onPress={() =>
                  router.navigate({
                    pathname: "/main/my-space/requests",
                    params: { variant: "outgoing" },
                  })
                }
              >
                <Text ellipsizeMode="tail" numberOfLines={1}>
                  {t("details.cta.viewRequest")}
                </Text>
              </Button>
            ) : null}

            <Button
              className={cn("rounded-xl", isJobRequested ? "flex-1" : "w-full")}
              onPress={() => {
                if (isJobRequested) cancelSheetRef.current?.show();
                else
                  router.push({
                    pathname: "/main/explore/job-apply",
                    params: { id },
                  });
              }}
              disabled={isJobRequestedPending || isCancelRequestPending}
              variant={isJobRequested ? "destructive" : "default"}
            >
              <Text
                numberOfLines={1}
                ellipsizeMode="tail"
                className="font-semibold"
              >
                {isJobRequested
                  ? t("details.cta.cancelApplication")
                  : t("details.cta.apply")}
              </Text>
            </Button>
          </View>
        ) : (
          <Button className="w-full rounded-xl" onPress={openManageJob}>
            <Text className="font-semibold">{t("details.cta.manage")}</Text>
          </Button>
        )}

        <CancelApplicationActionSheet
          ref={cancelSheetRef}
          onConfirm={() => cancelRequest()}
          isPending={isCancelRequestPending}
        />

        {isAssignedWorker ? (
          <View className={isLandscape ? "mt-1.5" : "mt-3"}>
            <Text className="text-center text-xs text-muted-foreground">
              {t("details.cta.assignedHint")}
            </Text>
          </View>
        ) : !isOwner ? (
          <View className={isLandscape ? "mt-1.5" : "mt-3"}>
            <Text className="text-center text-xs text-muted-foreground">
              {t("details.cta.chatHint", {
                name: identifyUser(job?.postedBy),
              })}
            </Text>
          </View>
        ) : null}
      </View>
    </View>
  );
};
