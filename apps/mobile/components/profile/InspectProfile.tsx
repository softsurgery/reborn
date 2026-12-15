import { cn } from "@softsurgery/lib";
import { View } from "react-native";
import { InspectBaseProfile } from "../profile/BaseProfile";
import { ApplicationHeader } from "@softsurgery/mobile-components";
import { StableSafeAreaView } from "@softsurgery/mobile-components";
import { AppHeaderBack } from "@softsurgery/mobile-components";
import { useScreenOrientation } from "@softsurgery/mobile-hooks";

interface InspectProfileProps {
  className?: string;
  id: string;
}

import { UserStoreProvider } from "@/hooks/stores/useUserStore";

export const InspectProfile = ({ className, id }: InspectProfileProps) => {
  const { isLandscape } = useScreenOrientation();
  return (
    <UserStoreProvider>
      <View className={cn("flex-1", className)}>
        <InspectBaseProfile
          id={id}
          coverExtra={
            <StableSafeAreaView
              edges={isLandscape ? ["left"] : ["left", "right"]}
              className="absolute top-0 left-0 right-0 z-30"
              pointerEvents="box-none"
            >
              <ApplicationHeader
                title=""
                shortcuts={[
                  {
                    key: "settings",
                    render: <AppHeaderBack />,
                  },
                ]}
              />
            </StableSafeAreaView>
          }
        />
      </View>
    </UserStoreProvider>
  );
};
