import { cn } from "@softsurgery/lib";
import { router } from "expo-router";
import { View } from "react-native";
import { FormBuilder } from "@softsurgery/mobile-form-builder";
import {
  ApplicationHeader,
  AppHeaderBack,
  StableSafeAreaView,
  Stepper,
} from "@softsurgery/mobile-components";
import React from "react";
import { ServerErrorResponse, Upload } from "@/types";
import { toast } from "sonner-native";
import { useMutation } from "@tanstack/react-query";
import { useApi, useLayoutConfig } from "@softsurgery/contexts";
import { useUploadMutation } from "@softsurgery/storage-consumer";
import { useSignUpFormStructure } from "./useSignUpFormStructure";
import { AcceptTerms } from "./AcceptTerms";
import { useSignupDebugButton } from "./useSignupDebugButton";
import {
  useIsPickingPicture,
  useScreenOrientation,
} from "@softsurgery/mobile-hooks";
import { useAuthStore, useAuthValidation } from "api-client/hooks/auth";
import {
  validateConfirmPassword,
  validateEmail,
  validateFirstName,
  validateLastName,
  validatePassword,
  validateUsername,
} from "api-client/hooks/auth/useAuthValidation";
import { useTranslation } from "i18n";

interface SignupLayoutProps {
  className?: string;
}

export const SignupLayout = ({ className }: SignupLayoutProps) => {
  const { safeAreaClassNames, applicationHeaderClassNames } = useLayoutConfig();
  const { t } = useTranslation("auth");
  const api = useApi();
  const authStore = useAuthStore();
  const resetAuthStore = useAuthStore((s) => s.reset);
  const { isLandscape } = useScreenOrientation();
  const { DebugButton } = useSignupDebugButton({ store: authStore });

  const {
    uploadFiles: uploadProfilePicture,
    isUploadPending: isProfilePictureUploadPending,
  } = useUploadMutation({
    onProgress: (progress: number) => {
      authStore.setNested("utilities.progress", progress);
    },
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

  const { onPickStart, onPickEnd } = useIsPickingPicture(
    isProfilePictureUploadPending,
  );

  const { signUpFormStructure, profilePictureFieldset } =
    useSignUpFormStructure({
      store: authStore,
      usernameValidation,
      emailValidation,
      uploadPicture: uploadProfilePicture,
      isProfilePictureUploadPending,
      onPickStart,
      onPickEnd,
    });

  React.useEffect(() => {
    return () => {
      resetAuthStore();
    };
  }, [resetAuthStore]);

  const { mutate: signUp, isPending: isSignUpPending } = useMutation({
    mutationFn: async () => {
      const payload = {
        ...authStore.signUpRequest,
        firstName: authStore.signUpRequest.firstName?.trim() || undefined,
        lastName: authStore.signUpRequest.lastName?.trim() || undefined,
      };
      return api.clientAuth.signUp(payload);
    },
    onSuccess: () => {
      toast.success(t("auth.signUp.toasts.success"));
      if (router.canDismiss()) {
        router.dismissTo("/auth/sign-in");
      } else {
        router.replace("/auth/sign-in");
      }
    },
    onError: (error: ServerErrorResponse) => {
      const message =
        error.response?.data?.message || t("auth.signUp.toasts.error");
      toast.error(message);
    },
  });

  const validateStep1 = () => {
    const fnError = validateFirstName(authStore.signUpRequest.firstName);
    const lnError = validateLastName(authStore.signUpRequest.lastName);
    const emError = validateEmail(authStore.signUpRequest.email);
    const unError = validateUsername(authStore.signUpRequest.username);
    const pwError = validatePassword(authStore.signUpRequest.password);
    const cpError = validateConfirmPassword(
      authStore.signUpRequest.password,
      authStore.utilities.confirmPassword,
    );
    const termsError = !authStore.utilities.acceptedTerms
      ? "auth.validation.signUp.termsRequired"
      : null;

    const errors: Record<string, string[]> = {};
    if (fnError) errors.firstName = [fnError];
    if (lnError) errors.lastName = [lnError];
    if (emError) {
      errors.email = [emError];
    } else if (emailValidation.isEmailTaken) {
      errors.email = ["auth.signUp.errors.emailTaken"];
    }
    if (unError) {
      errors.username = [unError];
    } else if (usernameValidation.isUsernameTaken) {
      errors.username = ["auth.signUp.errors.usernameTaken"];
    }
    if (pwError) errors.password = [pwError];
    if (cpError) errors.confirmPassword = [cpError];
    if (termsError) errors.terms = [termsError];

    authStore.set("signUpRequestErrors", errors);

    const isValid =
      !fnError &&
      !lnError &&
      !emError &&
      !unError &&
      !pwError &&
      !cpError &&
      !termsError &&
      !usernameValidation.isCheckingUsername &&
      !emailValidation.isCheckingEmail &&
      !usernameValidation.isUsernameTaken &&
      !emailValidation.isEmailTaken;

    return isValid;
  };

  const step1Validation =
    !usernameValidation.isCheckingUsername &&
    !emailValidation.isCheckingEmail &&
    !usernameValidation.isUsernameTaken &&
    !emailValidation.isEmailTaken &&
    !validateFirstName(authStore.signUpRequest.firstName) &&
    !validateLastName(authStore.signUpRequest.lastName) &&
    !!authStore.signUpRequest.email &&
    !validateEmail(authStore.signUpRequest.email) &&
    !!authStore.signUpRequest.username &&
    !validateUsername(authStore.signUpRequest.username) &&
    !!authStore.signUpRequest.password &&
    !validatePassword(authStore.signUpRequest.password) &&
    authStore.signUpRequest.password === authStore.utilities.confirmPassword &&
    authStore.utilities.acceptedTerms;

  return (
    <StableSafeAreaView
      className={cn("flex-1", className)}
      classNames={safeAreaClassNames}
    >
      <ApplicationHeader
        classNames={{ wrapper: applicationHeaderClassNames.wrapper }}
        titleVariant="large"
        reverse
        shortcuts={[
          {
            key: "back",
            render: <AppHeaderBack />,
          },
        ]}
      />
      <View className="flex-1 rounded-b-xl">
        <View className={cn("flex-1 px-2", className)}>
          <Stepper
            classNames={{
              wrapper: "px-2",
              controlsWrapper: isLandscape
                ? "mt-1 mb-2 pb-2"
                : "mt-1 mb-4 pb-8",
              progressWrapper: "pb-8",
            }}
            steps={[
              {
                title: t("auth.signUp.steps.personalInfo.title"),
                description: t("auth.signUp.steps.personalInfo.description"),
                component: (
                  <View key="step-0" className="mt-4">
                    <FormBuilder structure={signUpFormStructure} />
                    <AcceptTerms
                      className="px-2 pt-2 pb-4"
                      checked={authStore.utilities.acceptedTerms}
                      onCheckedChange={(checked) => {
                        authStore.setNested("utilities.acceptedTerms", checked);
                        if (checked) {
                          authStore.setNested("signUpRequestErrors.terms", []);
                        }
                      }}
                      error={
                        authStore.signUpRequestErrors?.terms?.[0]
                          ? t(authStore.signUpRequestErrors.terms[0])
                          : undefined
                      }
                      required
                    />
                    <DebugButton />
                  </View>
                ),
                validation: step1Validation,
                onNext: () => validateStep1(),
              },
              {
                title: t("auth.signUp.steps.picture.title"),
                description: t("auth.signUp.steps.picture.description"),
                component: (
                  <FormBuilder
                    key="step-1"
                    structure={profilePictureFieldset}
                  />
                ),
                validation: !!authStore.signUpRequest.pictureId,
              },
            ]}
            closingActions={[
              {
                id: "create-account",
                label: t("auth.signUp.actions.createAccount"),
                onPress: () => signUp(),
                disabled: isSignUpPending || isProfilePictureUploadPending,
              },
            ]}
          />
        </View>
      </View>
    </StableSafeAreaView>
  );
};
