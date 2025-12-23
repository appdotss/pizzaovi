import { useAudioPlayer } from "expo-audio";
import { Platform } from "react-native";
import { VolumeManager } from "react-native-volume-manager";

export const useNotificationSound = () => {
  const player = useAudioPlayer(require("../assets/sounds/notification.wav"));

  const playCriticalSound = async () => {
    try {
      if (Platform.OS !== "android") {
        return;
      }

      const hasDndAccess = await VolumeManager.checkDndAccess();
      if (!hasDndAccess) {
        const granted = await VolumeManager.requestDndAccess();
        if (!granted) {
          console.warn("DND Access denied. Cannot override silent mode.");
        }
      }

      await VolumeManager.setRingerMode(2 as any);
      await VolumeManager.setVolume(1.0, { type: "music" });
      await VolumeManager.setVolume(1.0, { type: "ring" });
      await VolumeManager.setVolume(1.0, { type: "notification" });
      player.seekTo(0);
      player.play();
    } catch (error) {
      console.error("Error playing critical sound:", error);
    }
  };

  return { playCriticalSound };
};
