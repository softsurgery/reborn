import React from "react";
import { useLocalSearchParams } from "expo-router";

export default function Screen() {
  const { id } = useLocalSearchParams();

  return <ConversationDetails id={id as string} />;
}
