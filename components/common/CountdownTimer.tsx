import { useCountdown } from "@/hooks/useCountdown";
import { formatSecondsToDigital } from "@/utils";
import React from "react";
import { Text } from "react-native";
import { vs } from "react-native-size-matters";

function CountdownTimer({ minutes }: { minutes: number }) {
  const secondsLeft = useCountdown(minutes);

  return (
    <Text
      style={{
        fontSize: 20,
        fontWeight: "bold",
        textAlign: "center",
        paddingVertical: vs(2),
      }}
    >
      {formatSecondsToDigital(secondsLeft)}
    </Text>
  );
}

export default React.memo(CountdownTimer);
