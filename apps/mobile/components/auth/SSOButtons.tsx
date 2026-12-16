import { useColorScheme } from "nativewind";
import { Image, Platform, View } from "react-native";
import React from "react";
import { cn } from "@softsurgery/lib";
import { DividedText } from "@softsurgery/mobile-components";
import { Button, Text } from "@softsurgery/mobile-ui";
import { router } from "expo-router";
import { useTranslation } from "i18n";
import { AcceptTerms } from "./AcceptTerms";
import { useSSO } from "api-client/hooks/auth";
import { useRTL } from "@softsurgery/mobile-hooks";

export interface SSOButtonsProps {
  className?: string;
  classic?: boolean;
  isSignInPending?: boolean;
  acceptTermsRequired?: boolean;
}

const IconSlot = ({
  children,
  isRTL,
}: {
  children: React.ReactNode;
  isRTL: boolean;
}) => (
  <View
    className={cn(
      "absolute z-10 flex h-full justify-center items-center",
      isRTL ? "right-5" : "left-5",
    )}
  >
    {children}
  </View>
);

export const SSOButtons = ({
  className,
  classic = false,
  isSignInPending = false,
  acceptTermsRequired = false,
}: SSOButtonsProps) => {
  const { t } = useTranslation("auth");
  const isRTL = useRTL();
  const { colorScheme } = useColorScheme();
  const [acceptedTerms, setAcceptedTerms] = React.useState(false);

  const {
    isPending: isSSOPending,
    signInWithGoogle,
    signInWithLinkedIn,
    signInWithApple,
    isGoogleReady,
    isLinkedInReady,
    isAppleReady,
  } = useSSO();

  const isDisabled =
    isSignInPending || isSSOPending || !(acceptedTerms || !acceptTermsRequired);

  return (
    <View
      className={cn("flex flex-col justify-center gap-3.5 py-5", className)}
    >
      {Platform.OS === "ios" && (
        <Button
          disabled={isDisabled || !isAppleReady}
          variant="outline"
          size="lg"
          className="relative flex flex-row items-center justify-center rounded-xl h-14"
          onPress={signInWithApple}
        >
          <IconSlot isRTL={isRTL}>
            <Image
              style={{ width: 24, height: 24 }}
              source={
                colorScheme === "dark"
                  ? require("~/assets/images/apple-dark.png")
                  : require("~/assets/images/apple.png")
              }
            />
          </IconSlot>

          <Text className="text-lg font-bold text-foreground">
            {t("onBoarding.actions.apple")}
          </Text>
        </Button>
      )}

      <Button
        disabled={isDisabled || !isGoogleReady}
        variant="outline"
        size="lg"
        className="relative flex flex-row items-center justify-center rounded-xl h-14"
        onPress={signInWithGoogle}
      >
        <IconSlot isRTL={isRTL}>
          <Image
            style={{ width: 24, height: 24 }}
            source={require("~/assets/images/google.png")}
          />
        </IconSlot>

        <Text className="text-lg font-bold text-foreground">
          {t("onBoarding.actions.google")}
        </Text>
      </Button>

      <Button
        disabled={isDisabled || !isLinkedInReady}
        variant="outline"
        size="lg"
        className="relative flex flex-row items-center justify-center rounded-xl h-14"
        onPress={signInWithLinkedIn}
      >
        <IconSlot isRTL={isRTL}>
          <Image
            style={{ width: 24, height: 24 }}
            source={require("~/assets/images/linkedIn.png")}
          />
        </IconSlot>

        <Text className="text-lg font-bold text-foreground">
          {t("onBoarding.actions.linkedIn")}
        </Text>
      </Button>

      {acceptTermsRequired && (
        <AcceptTerms
          className="mt-4"
          checked={acceptedTerms}
          onCheckedChange={setAcceptedTerms}
        />
      )}

      {classic && (
        <React.Fragment>
          <DividedText text={t("onBoarding.or")} />

          <Button
            disabled={isDisabled}
            size="lg"
            className="relative flex flex-row items-center justify-center rounded-xl h-14"
            onPress={() => router.push("/auth/sign-in")}
          >
            <Text className="text-lg font-bold text-primary-foreground">
              {t("onBoarding.actions.email")}
            </Text>
          </Button>
        </React.Fragment>
      )}
    </View>
  );
};
