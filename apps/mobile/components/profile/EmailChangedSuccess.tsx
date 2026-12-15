import { Success } from "@softsurgery/mobile-components";
import { ScrollView, View } from "react-native";
import { Button } from "@softsurgery/mobile-ui";
import { Text } from "@softsurgery/mobile-ui";
import { useRouter } from "expo-router";
import React from "react";
import { useQueryClient } from "@tanstack/react-query";
import { useScreenOrientation } from "@softsurgery/mobile-hooks";

export const EmailChangedSuccess = () => {
  const { isLandscape } = useScreenOrientation();
  const queryClient = useQueryClient();
  const router = useRouter();

  React.useEffect(() => {
    queryClient.invalidateQueries({ queryKey: ["current-user"] });
  }, []);

  return (
    <ScrollView
      className="flex-1"
      contentContainerStyle={{
        flexGrow: 1,
        alignItems: "center",
        justifyContent: "center",
        paddingVertical: 16,
      }}
    >
      <View className="items-center justify-center gap-4 px-4">
        <Success
          message="Your email has been verified successfully"
          size={isLandscape ? 160 : 300}
          className="flex flex-col justify-center items-center"
          textProps={{
            className: "text-center text-lg font-bold",
          }}
        />
        <Button onPress={() => router.replace("/main/(tabs)")}>
          <Text className="text-white text-center">Go back to explore menu</Text>
        </Button>
      </View>
    </ScrollView>
  );
};
