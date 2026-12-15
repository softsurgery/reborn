import React from "react";
import { useLocalSearchParams } from "expo-router";
import { ConversationDetails } from "@softsurgery/chat-materials/mobile";

export default function Screen() {
  const { id } = useLocalSearchParams();

  return <ConversationDetails id={id as string} />;
}
