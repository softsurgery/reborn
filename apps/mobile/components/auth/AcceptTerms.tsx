import { cn } from "@softsurgery/lib";
import { router } from "expo-router";
import { View } from "react-native";
import { Text, Checkbox } from "@softsurgery/mobile-ui";
import { useTranslation } from "i18n";
import { useRTL } from "@softsurgery/mobile-hooks";

interface AcceptTermsProps {
  className?: string;
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
  disabled?: boolean;
  error?: string;
  required?: boolean;
}

export const AcceptTerms = ({
  className,
  checked,
  onCheckedChange,
  disabled,
  error,
}: AcceptTermsProps) => {
  const { t } = useTranslation("auth");
  const isRTL = useRTL();
  return (
    <View className={cn("flex flex-col gap-1", className)}>
      <View
        className={cn(
          "flex items-center gap-2.5",
          isRTL ? "flex-row-reverse" : "flex-row",
        )}
      >
        <Checkbox
          checked={checked}
          onCheckedChange={onCheckedChange}
          disabled={disabled}
        />
        <Text
          className={cn(
            "flex-1 text-sm text-muted-foreground",
            isRTL && "text-right",
          )}
        >
          {t("onBoarding.terms.iAccept")}{" "}
          <Text
            className="text-sm text-foreground underline"
            onPress={() => router.push("/auth/legal?type=terms")}
          >
            {t("onBoarding.terms.termsOfUse")}
          </Text>{" "}
          {t("onBoarding.terms.and")}{" "}
          <Text
            className="text-sm text-foreground underline"
            onPress={() => router.push("/auth/legal?type=privacy")}
          >
            {t("onBoarding.terms.privacyPolicy")}
          </Text>
          .
        </Text>
      </View>
      {Boolean(error) && (
        <Text
          className={cn(
            "text-sm font-medium text-destructive",
            isRTL && "text-right",
          )}
        >
          {error}
        </Text>
      )}
    </View>
  );
};
