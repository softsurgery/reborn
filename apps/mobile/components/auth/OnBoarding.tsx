import React from "react";
import { Image } from "expo-image";
import { ScrollView, useWindowDimensions, View } from "react-native";
import { useSharedValue } from "react-native-reanimated";
import Carousel, {
  ICarouselInstance,
  Pagination,
} from "react-native-reanimated-carousel";
import { cn } from "@softsurgery/lib";
import { StableSafeAreaView } from "@softsurgery/mobile-components";
import { SSOButtons } from "./SSOButtons";
import { Rocket, Zap, ShieldCheck, Languages } from "lucide-react-native";
import {
  useColorPalette,
  useRTL,
  useScreenOrientation,
} from "@softsurgery/mobile-hooks";
import { ThemeToggle } from "@softsurgery/mobile-components";
import { LanguageSwitcher } from "@softsurgery/mobile-components";
import { Text, Icon } from "@softsurgery/mobile-ui";
import { useLayoutConfig } from "@softsurgery/contexts";
import { useTranslation } from "i18n";

const ONBOARDING_DATA = [
  {
    titleKey: "onBoarding.slides.welcome.title",
    descriptionKey: "onBoarding.slides.welcome.description",
    icon: Rocket,
  },
  {
    titleKey: "onBoarding.slides.integration.title",
    descriptionKey: "onBoarding.slides.integration.description",
    icon: Zap,
  },
  {
    titleKey: "onBoarding.slides.security.title",
    descriptionKey: "onBoarding.slides.security.description",
    icon: ShieldCheck,
  },
];

interface OnBoardingProps {
  className?: string;
}

export default function OnBoarding({ className }: OnBoardingProps) {
  const { safeAreaClassNames } = useLayoutConfig();
  const { t } = useTranslation("auth");
  const { palette, colorScheme } = useColorPalette();
  const isRTL = useRTL();
  const { width, height } = useWindowDimensions();
  const { isLandscape } = useScreenOrientation();
  const ref = React.useRef<ICarouselInstance>(null);
  const progress = useSharedValue<number>(0);

  const onPressPagination = (index: number) => {
    ref.current?.scrollTo({
      count: index - progress.value,
      animated: true,
    });
  };

  const carouselHeight = isLandscape ? 170 : 280;

  return (
    <StableSafeAreaView
      classNames={{
        safearea: safeAreaClassNames.safearea,
        wrapper: cn(safeAreaClassNames.wrapper, "bg-transparent"),
      }}
      className={cn("flex-1 justify-between", className)}
    >
      <ScrollView
        contentContainerStyle={{
          flexGrow: 1,
          justifyContent: "space-between",
        }}
        showsVerticalScrollIndicator={false}
      >
        <View className="flex-1 flex flex-col justify-between py-4">
          <View
            className={cn(
              "flex items-center justify-between",
              isRTL ? "flex-row-reverse" : "flex-row",
            )}
          >
            <View
              className={cn(
                "flex gap-3 px-6 items-center",
                isRTL ? "flex-row-reverse" : "flex-row",
              )}
            >
              <Image
                source={require("@/assets/images/reborn.png")}
                style={{
                  width: isLandscape ? 44 : 60,
                  height: isLandscape ? 44 : 60,
                  borderRadius: 12,
                }}
                contentFit="cover"
              />
              <Text
                className={cn(
                  "font-extrabold tracking-tight mt-2",
                  isLandscape ? "text-2xl" : "text-3xl",
                )}
              >
                Reborn
              </Text>
            </View>
            <View
              className={cn(
                "flex items-center",
                isRTL ? "flex-row-reverse ml-4" : "flex-row mr-4",
              )}
            >
              <LanguageSwitcher
                customTrigger={
                  <View className="mx-2">
                    <Icon
                      as={Languages}
                      className="text-foreground"
                      size={24}
                    />
                  </View>
                }
              />
              <ThemeToggle classNames={{ trigger: "mx-2" }} />
            </View>
          </View>

          <View className={cn("flex-1 justify-center", !isLandscape && "mt-8")}>
            <Carousel
              key={`carousel-${colorScheme}-${isLandscape}`}
              width={width}
              ref={ref}
              style={{ width: width, height: carouselHeight }}
              data={ONBOARDING_DATA}
              onProgressChange={progress}
              renderItem={({ item }) => {
                const IconComponent = item.icon;
                return (
                  <View className="flex-1 justify-center items-center px-8">
                    <View
                      className={cn(
                        "bg-primary/10 rounded-full",
                        isLandscape ? "p-3 mb-1" : "p-6 mb-2",
                      )}
                    >
                      <IconComponent
                        size={isLandscape ? 44 : 80}
                        color={palette.primary}
                        strokeWidth={1.5}
                      />
                    </View>
                    <Text
                      className={cn(
                        "font-bold text-center text-foreground",
                        isLandscape ? "text-xl mb-1" : "text-3xl mb-4",
                      )}
                    >
                      {t(item.titleKey)}
                    </Text>
                    <Text
                      className={cn(
                        "text-center text-muted-foreground leading-relaxed",
                        isLandscape ? "text-xs" : "text-base",
                      )}
                    >
                      {t(item.descriptionKey)}
                    </Text>
                  </View>
                );
              }}
              autoPlayInterval={4000}
              autoPlay
            />

            <Pagination.Basic
              key={`pagination-${colorScheme}`}
              progress={progress}
              data={ONBOARDING_DATA}
              dotStyle={{
                backgroundColor: palette.mutedForeground,
                borderRadius: 50,
                width: 8,
                height: 8,
              }}
              activeDotStyle={{
                backgroundColor: palette.foreground,
                width: 24,
                height: 8,
                borderRadius: 50,
              }}
              containerStyle={{ gap: 8, marginTop: isLandscape ? 10 : 24 }}
              onPress={onPressPagination}
            />
          </View>
          <View
            className={cn(
              "mx-6 mb-4",
              isLandscape ? "mt-4 max-w-xl self-center w-full" : "mt-8",
            )}
          >
            <SSOButtons isSignInPending={false} classic acceptTermsRequired />
          </View>
        </View>
      </ScrollView>
    </StableSafeAreaView>
  );
}
