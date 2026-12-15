import React from "react";
import { Stack } from "expo-router";
import { useCheckHealth } from "@/hooks/content/useCheckHealth";
import { useAuthPersistStore } from "@softsurgery/hooks/stores";
import { useMobilePresence, useRTL } from "@softsurgery/mobile-hooks";
import { NotificationType } from "@/types";
import { useQueryClient } from "@tanstack/react-query";
import * as Notifications from "expo-notifications";
import {
  NotificationConfigProvider,
  NotificationContext,
  useNotificationResponseNavigation,
  useNotifications,
} from "@softsurgery/notification-materials/mobile";
import { useChatConfig } from "@softsurgery/contexts";
import {
  ChatConfigProvider,
  ChatContext,
  presentChatMessageNotification,
  useChat,
  useChatPendingSync,
} from "@softsurgery/chat-materials/mobile";
import {
  getChatNotificationDestination,
  getNotificationDestination,
  useBootstrapNotificationConfig,
} from "@/constants/notification-config";

if (Notifications) {
  Notifications.setNotificationHandler({
    handleNotification: async () => ({
      shouldShowAlert: true,
      shouldPlaySound: true,
      shouldSetBadge: false,
      shouldShowBanner: true,
      shouldShowList: true,
    }),
  });
}
export default function MainLayout() {
  const isRTL = useRTL();
  const queryClient = useQueryClient();
  const isAuthenticated = useAuthPersistStore((s) => s.isAuthenticated);

  useCheckHealth({
    enabled: isAuthenticated,
  });
  useMobilePresence({
    enabled: isAuthenticated,
  });
  useNotificationResponseNavigation(isAuthenticated);

  const chatConfig = useChatConfig();
  const { count: chatCount, resetCount: resetChatCount } = useChat({
    enabled: isAuthenticated,
    fetchConversations: false,
    onIncomingMessageNotification: (input) =>
      presentChatMessageNotification({
        ...input,
        getDestination: getChatNotificationDestination,
      }),
  });
  useChatPendingSync({
    enabled: isAuthenticated,
  });

  const notificationConsequences = React.useMemo(
    () => ({
      [NotificationType.TEST]: () => {},
      [NotificationType.NEW_SIGNIN]: () => {},
      [NotificationType.NEW_MESSAGE]: () => {},
      [NotificationType.JOB_REQUEST_APPROVED]: () => {
        queryClient.invalidateQueries({ queryKey: ["requests", "outgoing"] });
      },
      [NotificationType.JOB_REQUEST_REJECTED]: () => {
        queryClient.invalidateQueries({ queryKey: ["requests", "outgoing"] });
      },
      [NotificationType.NEW_JOB_REQUEST]: () => {
        queryClient.invalidateQueries({ queryKey: ["requests", "incoming"] });
      },
      [NotificationType.NEW_FOLLOWER]: () => {
        queryClient.invalidateQueries({ queryKey: ["followers"] });
        queryClient.invalidateQueries({ queryKey: ["follow-data-count"] });
        queryClient.invalidateQueries({ queryKey: ["social-data"] });
      },
    }),
    [queryClient],
  );

  const {
    count: notificationCount,
    notifications,
    resetCount: resetNotificationCount,
  } = useNotifications({
    enabled: isAuthenticated,
    consequences: notificationConsequences,
    getDestination: getNotificationDestination,
  });

  const notificationConfig = useBootstrapNotificationConfig();
  const notificationContextValue = React.useMemo(
    () => ({
      count: notificationCount,
      notifications,
      resetCount: resetNotificationCount,
    }),
    [notificationCount, notifications, resetNotificationCount],
  );

  const chatContextValue = React.useMemo(
    () => ({
      count: chatCount,
      resetCount: resetChatCount,
    }),
    [chatCount, resetChatCount],
  );

  return (
    <NotificationContext.Provider value={notificationContextValue}>
      <NotificationConfigProvider value={notificationConfig}>
        <ChatContext.Provider value={chatContextValue}>
          <ChatConfigProvider value={chatConfig}>
            <Stack
              screenOptions={{
                // @ts-ignore: customAnimationOnGesture is supported by react-native-screens on iOS
                customAnimationOnGesture: true,
                fullScreenGestureEnabled: true,
              }}
            >
              <Stack.Screen
                name="index"
                options={{
                  title: "",
                  headerShown: false,
                  animation: "fade_from_bottom",
                  animationDuration: 200,
                }}
              />
              {/* Main Application */}
              <Stack.Screen
                name="(tabs)"
                options={{
                  title: "",
                  headerShown: false,
                  animation: "fade_from_bottom",
                  animationDuration: 200,
                }}
              />
              {/* Account *********************************************************************************************************************/}
              <Stack.Screen
                name="account/email-success"
                options={{
                  title: "",
                  headerShown: false,
                  animation: "fade_from_bottom",
                  animationDuration: 200,
                }}
              />
              <Stack.Screen
                name="account/inspect-profile"
                options={{
                  title: "My Profile",
                  headerShown: false,
                  animation: isRTL ? "slide_from_left" : "slide_from_right",
                }}
              />
              <Stack.Screen
                name="account/update-profile"
                options={{
                  headerShown: false,
                  title: "Update Profile",
                  animation: isRTL ? "slide_from_left" : "slide_from_right",
                }}
              />
              <Stack.Screen
                name="account/user-preferences"
                options={{
                  title: "User Preferences",
                  headerShown: false,
                  animation: isRTL ? "slide_from_left" : "slide_from_right",
                }}
              />
              <Stack.Screen
                name="account/support/report-bug"
                options={{
                  headerShown: false,
                  title: "Report a Bug",
                  animation: isRTL ? "slide_from_left" : "slide_from_right",
                }}
              />
              <Stack.Screen
                name="account/support/send-feedback"
                options={{
                  headerShown: false,
                  title: "Send us feedback",
                  animation: isRTL ? "slide_from_left" : "slide_from_right",
                }}
              />
              <Stack.Screen
                name="account/support/faqs"
                options={{
                  headerShown: false,
                  title: "FAQs",
                  animation: isRTL ? "slide_from_left" : "slide_from_right",
                }}
              />
              {/* Career *********************************************************************************************************************/}
              <Stack.Screen
                name="account/career/create-experience"
                options={{
                  title: "Create Experience",
                  headerShown: false,
                }}
              />
              <Stack.Screen
                name="account/career/update-experiences"
                options={{
                  title: "Experiences",
                  headerShown: false,
                }}
              />
              <Stack.Screen
                name="account/career/update-experience"
                options={{
                  title: "Edit Experience",
                  headerShown: false,
                }}
              />
              <Stack.Screen
                name="account/career/delete-experience"
                options={{
                  title: "Delete Experience",
                  headerShown: false,
                }}
              />

              <Stack.Screen
                name="account/career/create-education"
                options={{
                  title: "Create Education",
                  headerShown: false,
                }}
              />
              <Stack.Screen
                name="account/career/update-education"
                options={{
                  title: "Edit Education",
                  headerShown: false,
                }}
              />
              <Stack.Screen
                name="account/career/update-educations"
                options={{
                  title: "Educations",
                  headerShown: false,
                }}
              />
              <Stack.Screen
                name="account/career/delete-education"
                options={{
                  title: "Delete Education",
                  headerShown: false,
                }}
              />

              <Stack.Screen
                name="account/create-skill"
                options={{
                  title: "Create Skill",
                  headerShown: false,
                }}
              />
              <Stack.Screen
                name="account/update-skills"
                options={{
                  title: "Update Skills",
                  headerShown: false,
                }}
              />

              {/* Explore *********************************************************************************************************************/}

              <Stack.Screen
                name="explore/job-search"
                options={{
                  title: "",
                  animation: "slide_from_bottom",
                  animationDuration: 300,
                  headerStyle: {},
                }}
              />
              <Stack.Screen
                name="explore/job-details"
                options={{
                  title: "",
                  headerShown: false,
                  animation: isRTL ? "slide_from_left" : "slide_from_right",
                }}
              />
              <Stack.Screen
                name="explore/job-apply"
                options={{
                  title: "",
                  headerShown: false,
                  animation: isRTL ? "slide_from_left" : "slide_from_right",
                }}
              />
              <Stack.Screen
                name="explore/inspect-profile"
                options={{
                  title: "",
                  headerShown: false,
                  animation: isRTL ? "slide_from_left" : "slide_from_right",
                }}
              />

              <Stack.Screen
                name="connections"
                options={{
                  title: "",
                  headerShown: false,
                  animation: isRTL ? "slide_from_left" : "slide_from_right",
                }}
              />

              {/* My Space *********************************************************************************************************************/}
              <Stack.Screen
                name="my-space/requests"
                options={{
                  title: "Requests",
                  headerShown: false,
                  animation: isRTL ? "slide_from_left" : "slide_from_right",
                }}
              />
              <Stack.Screen
                name="my-space/request-details"
                options={{
                  title: "Request Details",
                  headerShown: false,
                  animation: isRTL ? "slide_from_left" : "slide_from_right",
                }}
              />
              <Stack.Screen
                name="my-space/quick-actions/saved"
                options={{
                  title: "saved",
                  headerShown: false,
                  animation: isRTL ? "slide_from_left" : "slide_from_right",
                }}
              />
              <Stack.Screen
                name="my-space/quick-actions/work"
                options={{
                  title: "Work",
                  headerShown: false,
                  animation: isRTL ? "slide_from_left" : "slide_from_right",
                }}
              />
              <Stack.Screen
                name="my-space/quick-actions/jobs"
                options={{
                  title: "My Jobs",
                  headerShown: false,
                  animation: isRTL ? "slide_from_left" : "slide_from_right",
                }}
              />
              <Stack.Screen
                name="my-space/quick-actions/viewed"
                options={{
                  title: "Viewed",
                  headerShown: false,
                  animation: isRTL ? "slide_from_left" : "slide_from_right",
                }}
              />
              <Stack.Screen
                name="my-space/new-job"
                options={{
                  headerShown: false,
                  title: "New Job",
                }}
              />
              <Stack.Screen
                name="my-space/update-job"
                options={{
                  title: "Update Job",
                  headerShown: false,
                  animation: isRTL ? "slide_from_left" : "slide_from_right",
                }}
              />
              <Stack.Screen
                name="my-space/manage-job"
                options={{
                  title: "Manage Job",
                  headerShown: false,
                  animation: isRTL ? "slide_from_left" : "slide_from_right",
                }}
              />
              <Stack.Screen
                name="my-space/request-update"
                options={{
                  title: "Update Job Application",
                  headerShown: false,
                  animation: isRTL ? "slide_from_left" : "slide_from_right",
                }}
              />

              <Stack.Screen
                name="explore/job-filters"
                options={{
                  title: "Job Filters",
                  headerShown: false,
                  animation: "slide_from_bottom",
                }}
              />

              {/* Finance *********************************************************************************************************************/}
              <Stack.Screen
                name="finance/topup"
                options={{
                  title: "Top Up Balance",
                  headerShown: false,
                  animation: "slide_from_bottom",
                }}
              />
              <Stack.Screen
                name="finance/transactions"
                options={{
                  title: "Transactions",
                  headerShown: false,
                  animation: isRTL ? "slide_from_left" : "slide_from_right",
                }}
              />
              <Stack.Screen
                name="finance/transaction"
                options={{
                  title: "Transaction Details",
                  headerShown: false,
                  animation: isRTL ? "slide_from_left" : "slide_from_right",
                }}
              />

              {/* Notifications *********************************************************************************************************************/}
              <Stack.Screen
                name="notifications"
                options={{
                  title: "Notifications",
                  headerShown: false,
                  animation: isRTL ? "slide_from_left" : "slide_from_right",
                }}
              />
              <Stack.Screen
                name="settings/index"
                options={{
                  title: "Settings",
                  headerShown: false,
                  animation: "fade_from_bottom",
                  animationDuration: 200,
                }}
              />
              <Stack.Screen
                name="settings/terms"
                options={{
                  title: "Terms & Conditions",
                  headerShown: false,
                  animation: "fade_from_bottom",
                  animationDuration: 200,
                }}
              />
              <Stack.Screen
                name="settings/privacy-policy"
                options={{
                  title: "Privacy Policy",
                  headerShown: false,
                  animation: "fade_from_bottom",
                  animationDuration: 200,
                }}
              />
              <Stack.Screen
                name="settings/about"
                options={{
                  title: "About Reborn",
                  headerShown: false,
                  animation: "fade_from_bottom",
                  animationDuration: 200,
                }}
              />
              <Stack.Screen
                name="settings/privacy-security"
                options={{
                  title: "Privacy & Security",
                  headerShown: false,
                  animation: isRTL ? "slide_from_left" : "slide_from_right",
                }}
              />
              <Stack.Screen
                name="settings/theme"
                options={{
                  title: "Theme",
                  headerShown: false,
                  animation: "fade_from_bottom",
                  animationDuration: 200,
                }}
              />
              <Stack.Screen
                name="settings/language"
                options={{
                  title: "Language",
                  headerShown: false,
                  animation: "fade_from_bottom",
                  animationDuration: 200,
                }}
              />
              <Stack.Screen
                name="account/change-email"
                options={{
                  title: "Change Email",
                  headerShown: false,
                  animation: isRTL ? "slide_from_left" : "slide_from_right",
                }}
              />
              <Stack.Screen
                name="account/change-password"
                options={{
                  title: "Change Password",
                  headerShown: false,
                  animation: isRTL ? "slide_from_left" : "slide_from_right",
                }}
              />
              <Stack.Screen
                name="settings/verify-email"
                options={{
                  title: "Verify Email",
                  headerShown: false,
                  animation: isRTL ? "slide_from_left" : "slide_from_right",
                }}
              />
              {/* Chat  ********************************************************************************************* */}

              <Stack.Screen
                name="chat/conversation"
                options={{
                  title: "",
                  headerShown: false,
                }}
              />
              <Stack.Screen
                name="chat/conversation-details"
                options={{
                  title: "conversationDetails",
                  headerShown: false,
                }}
              />
              <Stack.Screen
                name="chat/report-conversation"
                options={{
                  title: "reportConversation",
                  headerShown: false,
                }}
              />
              <Stack.Screen
                name="chat/conversation-resource-details"
                options={{
                  title: "mediaFilesLinks",
                  headerShown: false,
                }}
              />
              {/* Test */}
              <Stack.Screen
                name="test"
                options={{
                  title: "TEST",
                  animation: isRTL ? "slide_from_left" : "slide_from_right",
                }}
              />
            </Stack>
          </ChatConfigProvider>
        </ChatContext.Provider>
      </NotificationConfigProvider>
    </NotificationContext.Provider>
  );
}
