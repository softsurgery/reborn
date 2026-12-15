import React from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { router } from "expo-router";
import { ScrollView, useWindowDimensions, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { api } from "@/api";
import { useFollowSystem } from "@/hooks/content/useFollowSystem";
import { useSocialStat } from "@/hooks/content/user/useSocialStat";
import {
  identifyUser,
  identifyUserAvatar,
  useCurrentUser,
  useIdentifiedUser,
} from "@softsurgery/um";
import { ServerErrorResponse, UpdateUserDto } from "@/types";
import { Text } from "@softsurgery/mobile-ui";
import { cn } from "@softsurgery/lib";
import { useUserStore } from "@/hooks/stores/useUserStore";
import { SocialStat } from "./social/SocialStat";
import { useTranslation } from "i18n";
import { useExperiences } from "@/hooks/content/user/useExperiences";
import { useEducations } from "@/hooks/content/user/useEducations";
import { useSkills } from "@/hooks/content/reference-types/useSkills";
import { useUserSkills } from "@/hooks/content/user/useUserSkills";
import { ProfileAvatar } from "./ProfileAvatar";
import { ProfileCover } from "./ProfileCover";
import { toast } from "sonner-native";
import { BaseProfileSkeleton } from "./BaseProfileSkeleton";
import { ProfileStat } from "./ProfileStat";
import { ProfileTabs } from "./ProfileTabs";
import { useScrollableElement } from "@/hooks/useScrollableElement";
import Animated, { FadeInUp } from "react-native-reanimated";
import { useRTL, useScreenOrientation } from "@softsurgery/mobile-hooks";
import { useLoader } from "@softsurgery/contexts";
import { useStartConversation } from "@softsurgery/chat-materials/mobile";

interface InspectBaseProfileProps {
  className?: string;
  id: string;
  coverExtra?: React.ReactNode;
  customContent?: React.ReactNode;
  overrideContent?: boolean;
}

export const InspectBaseProfile = ({
  className,
  id,
  coverExtra,
  customContent,
  overrideContent = true,
}: InspectBaseProfileProps) => {
  const isRTL = useRTL();
  const { isLandscape } = useScreenOrientation();
  const { width: screenWidth } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const leftPaneWidth = Math.min(Math.round(screenWidth * 0.42), 500);
  const {
    animatedHeaderStyle,
    contentAnimatedStyle,
    handleScroll,
    onLayout,
    scrollRef,
    scrollToTop,
  } = useScrollableElement({
    duration: 400,
    deltaThreshold: 100,
    ignoreTopInset: true,
  });

  const { t } = useTranslation("menu");

  const queryClient = useQueryClient();
  const userStore = useUserStore();
  const { setLoading } = useLoader();

  const { user, refetchUser, isUserPending } = useIdentifiedUser({
    id,
  });
  const { currentUser, refetchCurrentUser } = useCurrentUser();

  const identity = React.useMemo(() => identifyUser(user), [user]);
  const fallback = React.useMemo(() => identifyUserAvatar(user), [user]);

  const { mutate: sendVerifyEmail, isPending: isSendVerifyEmailPending } =
    useMutation({
      mutationFn: () => api.auth.sendVerifyEmail(user?.email),
      onMutate: () => setLoading(true),
      onSettled: () => setLoading(false),
      onSuccess: () => {
        toast.success(t("menu.toasts.emailSent"), {
          description: t("menu.toasts.emailSentDescription"),
        });
      },
      onError: (error: ServerErrorResponse) => {
        toast.error(
          error.response?.data?.message || t("menu.toasts.emailError"),
          {},
        );
      },
    });

  const { startConversation, isStartingConversation } = useStartConversation({
    onSuccess: (conversation) => {
      router.push({
        pathname: "/main/chat/conversation",
        params: {
          id: String(conversation.id),
          userId: user?.id,
          identifier: identity,
          pictureId: user?.pictureId ? String(user.pictureId) : "",
          avatarFallback: fallback,
        },
      });
    },
    onError: (error: any) => {
      toast.error(
        error?.response?.data?.message || t("menu.toasts.emailError"),
        {},
      );
    },
  });

  const hasSeededRef = React.useRef(false);

  React.useEffect(() => {
    if (!user || hasSeededRef.current) return;

    userStore.set("response", user);
    userStore.set("updateDto", {
      profile: {
        experiences: structuredClone(user.experiences),
      },
    } as UpdateUserDto);

    hasSeededRef.current = true;
  }, [user]);

  const {
    isFollowing,
    refetchIsFollowing,
    refetchFollowers,
    refetchFollowing,
    followUser,
    unfollowUser,
  } = useFollowSystem({
    id: userStore?.response?.id!,
    use: ["is-following", "followers", "followings"],
    follow: {
      onSuccess: () => {
        queryClient.invalidateQueries({
          queryKey: ["follow-data-count", user?.id],
        });
        queryClient.invalidateQueries({
          queryKey: ["social-data", user?.id],
        });
        refetchFollowers();
        refetchFollowing();
        refetchIsFollowing();
        refetchSocialStat();
      },
      onError: (err: ServerErrorResponse) => {
        toast.error(err.response?.data.message || "Failed to follow user");
      },
    },
    unfollow: {
      onSuccess: () => {
        queryClient.invalidateQueries({
          queryKey: ["follow-data-count", user?.id],
        });
        queryClient.invalidateQueries({
          queryKey: ["social-data", user?.id],
        });
        refetchFollowers();
        refetchFollowing();
        refetchIsFollowing();
        refetchSocialStat();
      },
      onError: (err: ServerErrorResponse) => {
        toast.error(err.response?.data.message || "Failed to unfollow user");
      },
    },
  });

  const { isPending: isSocialStatPending, refetch: refetchSocialStat } =
    useSocialStat({ userId: user?.id });

  // experience side-effects
  const { experiences, isExperiencesPending, refetchExperiences } =
    useExperiences({ id, enabled: !!user });
  React.useEffect(() => {
    if (experiences) userStore?.set("experiences", experiences);
  }, [experiences]);

  // education side-effects
  const { educations, isEducationsPending, refetchEducations } = useEducations({
    id,
    enabled: !!user,
  });
  React.useEffect(() => {
    if (educations) userStore?.set("educations", educations);
  }, [educations]);

  // skills side-effects
  const { skills } = useSkills({ enabled: !!user });

  const { userSkills, isUserSkillsPending, refetchUserSkills } = useUserSkills({
    userId: id,
    enabled: !!user,
  });

  React.useEffect(() => {
    return () => {
      userStore?.reset();
    };
  }, []);

  const onRefresh = async () => {
    await Promise.allSettled([
      refetchUser(),
      refetchSocialStat(),
      refetchCurrentUser(),
      refetchExperiences(),
      refetchEducations(),
      refetchUserSkills(),
    ]);
  };

  const refreshing =
    isUserPending ||
    isSocialStatPending ||
    isExperiencesPending ||
    isEducationsPending ||
    isUserSkillsPending;

  if (refreshing || !user) {
    return <BaseProfileSkeleton className={className} />;
  }

  const profileHeaderSection = (
    <>
      <ProfileCover
        user={user}
        currentUser={currentUser}
        onRefresh={onRefresh}
        coverExtra={coverExtra}
      />
      <View
        className={cn("flex-col z-10", isRTL ? "items-end" : "items-start")}
        style={{
          marginTop: isLandscape ? -40 : -48,
          paddingRight: isLandscape ? 16 : 16,
          paddingLeft: isLandscape ? Math.max(insets.left, 16) : 16,
        }}
      >
        <View
          className={cn(
            "w-full items-end justify-between",
            isRTL ? "flex-row-reverse" : "flex-row",
          )}
        >
          <ProfileAvatar
            user={user}
            currentUser={currentUser}
            onRefresh={onRefresh}
            size={isLandscape ? 76 : 100}
          />
          {!isLandscape && (
            <ProfileStat
              user={user}
              currentUser={currentUser}
              sendVerifyEmail={sendVerifyEmail}
              isSendVerifyEmailPending={isSendVerifyEmailPending}
              isFollowing={isFollowing}
              onFollowPress={() =>
                isFollowing ? unfollowUser() : followUser()
              }
              onSendMessagePress={() =>
                startConversation({ users: [user?.id!] })
              }
            />
          )}
        </View>

        {/* Identity */}
        <Animated.View
          entering={FadeInUp.duration(400).delay(150)}
          className={cn(
            "flex flex-col items-start justify-between mt-3 w-full gap-2",
            isRTL && "items-end",
          )}
        >
          <View className="w-full min-w-0">
            <Text
              className="text-lg font-bold text-foreground"
              numberOfLines={1}
              ellipsizeMode="tail"
            >
              {identity}
            </Text>
            {id && (
              <View
                className={cn(
                  "flex-col justify-between gap-2",
                  isRTL ? "items-end" : "items-start",
                )}
              >
                <View
                  className={cn(
                    "flex items-center gap-2",
                    isRTL ? "flex-row-reverse" : "flex-row",
                  )}
                >
                  <Text
                    className="text-sm text-muted-foreground"
                    numberOfLines={1}
                    ellipsizeMode="tail"
                  >
                    @{user?.username}
                  </Text>
                </View>
                {isLandscape && (
                  <ProfileStat
                    user={user}
                    currentUser={currentUser}
                    sendVerifyEmail={sendVerifyEmail}
                    isSendVerifyEmailPending={isSendVerifyEmailPending}
                    isFollowing={isFollowing}
                    onFollowPress={() =>
                      isFollowing ? unfollowUser() : followUser()
                    }
                    onSendMessagePress={() =>
                      startConversation({ users: [user?.id!] })
                    }
                  />
                )}
              </View>
            )}
          </View>
        </Animated.View>
      </View>

      <Animated.View entering={FadeInUp.duration(400).delay(220)}>
        <SocialStat
          className={isLandscape ? "w-full px-4 mt-2" : "w-[70vw] mx-auto mt-4"}
          userId={user?.id}
        />
      </Animated.View>

      {/* Bio + Sections */}
      <View className="flex flex-col">
        {overrideContent && customContent ? customContent : null}
      </View>
    </>
  );

  const tabsElement = (
    <ProfileTabs
      user={user}
      currentUser={currentUser}
      onRefresh={onRefresh}
      refreshing={refreshing}
      experiences={experiences as any}
      educations={educations as any}
      skills={skills as any}
      userSkills={userSkills as any}
      handleScroll={isLandscape ? undefined : handleScroll}
      scrollRef={scrollRef}
      scrollToTop={scrollToTop}
      initialWidth={isLandscape ? screenWidth - leftPaneWidth : undefined}
    />
  );

  return (
    <View
      className={cn("bg-background flex-1", className)}
      style={{ flexDirection: isLandscape ? "row" : "column" }}
    >
      {isLandscape ? (
        <>
          <View
            className="border-r-2 border-primary/25 dark:border-border"
            style={{ width: leftPaneWidth }}
          >
            <ScrollView
              showsVerticalScrollIndicator={false}
              contentContainerStyle={{ paddingBottom: 16 }}
            >
              {profileHeaderSection}
            </ScrollView>
          </View>
          <View
            key="landscape-tabs"
            className="flex-1"
            style={{
              flex: 1,
              paddingTop: insets.top,
              paddingRight: insets.right,
            }}
          >
            {tabsElement}
          </View>
        </>
      ) : (
        <>
          <Animated.View style={animatedHeaderStyle}>
            <View className="pb-4" onLayout={onLayout}>
              {profileHeaderSection}
            </View>
          </Animated.View>
          <Animated.View
            key="portrait-tabs"
            entering={FadeInUp.duration(450).delay(280)}
            className={cn("flex-1")}
            style={contentAnimatedStyle}
          >
            {tabsElement}
          </Animated.View>
        </>
      )}
    </View>
  );
};
