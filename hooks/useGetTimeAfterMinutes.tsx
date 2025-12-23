import { useCallback } from "react";

export function useGetTimeAfterMinutes(
  acceptedTimeData: { id: string; time: string }[]
) {
  const getTimeAfterMinutes = useCallback(
    (id: string) => {
      const timeEntry = acceptedTimeData.find((entry) => entry.id === id);

      if (!timeEntry) {
        throw new Error("Invalid id");
      }

      const minutesToAdd = parseInt(
        timeEntry.time.replace("+", "").replace(" minutes", ""),
        10
      );
      const now = new Date();
      now.setMinutes(now.getMinutes() + minutesToAdd);

      const hours = String(now.getHours()).padStart(2, "0");
      const minutes = String(now.getMinutes()).padStart(2, "0");
      const year = now.getFullYear();
      const month = String(now.getMonth() + 1).padStart(2, "0");
      const day = String(now.getDate()).padStart(2, "0");

      return `${hours}:${minutes} ${year}-${month}-${day} (+${minutesToAdd} min)`;
    },
    [acceptedTimeData]
  );

  return getTimeAfterMinutes;
}
