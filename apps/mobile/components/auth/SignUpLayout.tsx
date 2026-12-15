import { cn } from "@softsurgery/lib";
import { router } from "expo-router";
import { View } from "react-native";
import { FormBuilder } from "@softsurgery/mobile-form-builder";
import {
  ApplicationHeader,
  StableSafeAreaView,
} from "@softsurgery/mobile-components";
import { ChevronLeft } from "lucide-react-native";
import { Stepper } from "@softsurgery/mobile-components";
import React from "react";
import { ServerErrorResponse, Upload } from "@/types";
import { toast } from "sonner-native";
import { useMutation } from "@tanstack/react-query";
import { api } from "@/api";
import { useUploadMutation } from "@/hooks/content/useUploadMutation";
import { useSignUpFormStructure } from "./useSignUpFormStructure";
import { useScreenOrientation } from "@softsurgery/mobile-hooks";
import { useAuthStore, useAuthValidation } from "api-client";
import { useTranslation } from "i18n";

interface SignupLayoutProps {
  className?: string;
}

export const SignupLayout = ({ className }: SignupLayoutProps) => {
  const { t } = useTranslation("auth");
  const authStore = useAuthStore();
  const { isLandscape } = useScreenOrientation();

  const {
    uploadFiles: uploadProfilePicture,
    isUploadPending: isProfilePictureUploadPending,
  } = useUploadMutation({
    onSuccess: (response: Upload[]) => {
      authStore.setNested("signUpRequest.pictureId", response?.[0]?.id);
    },
    onError: (error: ServerErrorResponse) => {
      toast.error(
        error.response?.data?.message || t("auth.signUp.toasts.uploadError"),
        {},
      );
    },
  });

  const { usernameValidation, emailValidation } = useAuthValidation();

  const { signUpFormStructure } = useSignUpFormStructure({
    store: authStore,
    usernameValidation,
    emailValidation,
    uploadPicture: uploadProfilePicture,
    isProfilePictureUploadPending,
  });

  React.useEffect(() => {
    return () => {
      authStore.reset();
    };
  }, []);

  const { mutate: signUp, isPending: isSignUpPending } = useMutation({
    mutationFn: async () => api.auth.signUp(authStore.signUpRequest),
    onSuccess: () => {
      toast.success(t("auth.signUp.toasts.success"));
      router.push("/auth/sign-in");
    },
    onError: (error: ServerErrorResponse) => {
      const message =
        error.response?.data?.message || t("auth.signUp.toasts.error");
      toast.error(message);
    },
  });

  const step1Validation =
    !usernameValidation.isCheckingUsername &&
    !emailValidation.isCheckingEmail &&
    !usernameValidation.isUsernameTaken &&
    !emailValidation.isEmailTaken &&
    !!authStore.signUpRequest.username &&
    !!authStore.signUpRequest.email &&
    !!authStore.signUpRequest.firstName &&
    !!authStore.signUpRequest.lastName &&
    !!authStore.signUpRequest.password &&
    authStore.signUpRequest.password.length >= 8 &&
    authStore.signUpRequest.password === authStore.utilities.confirmPassword;

  return (
    <StableSafeAreaView className={cn("flex-1 bg-card", className)}>
      <ApplicationHeader
        classNames={{ wrapper: "border-b border-border pb-2" }}
        titleVariant="large"
        shortcuts={[
          {
            key: "back",
            icon: ChevronLeft,
            onPress: () => {
              router.back();
            },
          },
        ]}
      />
      <View className="flex-1 bg-background">
        <View className={cn("flex-1 px-2 bg-background", className)}>
          <Stepper
            classNames={{
              controlsWrapper: isLandscape ? "pb-2" : "pb-8",
            }}
            steps={[
              {
                title: t("auth.signUp.steps.personalInfo.title"),
                description: t("auth.signUp.steps.personalInfo.description"),
                component: <FormBuilder structure={signUpFormStructure} />,
                validation: step1Validation,
              },
              // {
              //   title: "Show us your face",
              //   description:
              //     "Upload a profile picture to personalize your account.",
              //   component: <FormBuilder structure={profilePictureFieldset} />,
              //   validation: !!authStore.signUpRequest.pictureId,
              // },
            ]}
            closingActions={[
              {
                id: "create-account",
                label: t("auth.signUp.actions.createAccount"),
                onPress: () => signUp(),
                disabled: isSignUpPending,
              },
            ]}
          />
        </View>
      </View>
    </StableSafeAreaView>
  );
};
