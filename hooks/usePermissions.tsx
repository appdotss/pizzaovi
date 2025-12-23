import { useCallback, useEffect, useState } from "react";
import { AppState, Linking, PermissionsAndroid, Platform } from "react-native";
import { VolumeManager } from "react-native-volume-manager";

type PermissionResult = {
  loading: boolean;
  granted: boolean;
};

const CORE_PERMISSIONS = [
  PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
  PermissionsAndroid.PERMISSIONS.BLUETOOTH_SCAN,
];

const NOTIFICATION_PERMISSION =
  PermissionsAndroid.PERMISSIONS.POST_NOTIFICATIONS;

export const openAppSettings = async () => {
  if (Platform.OS !== "android") return;

  try {
    const dndGranted = await VolumeManager.checkDndAccess();
    if (!dndGranted) {
      await VolumeManager.requestDndAccess();
      return;
    }
    await Linking.openSettings();
  } catch (error) {
    console.error("Error opening settings:", error);
    Linking.openSettings().catch((err) =>
      console.error("Failed to open settings fallback:", err)
    );
  }
};

const usePermissions = (): PermissionResult => {
  const [status, setStatus] = useState<PermissionResult>({
    loading: true,
    granted: false,
  });

  const checkAndRequestPermissions = useCallback(async () => {
    if (Platform.OS !== "android") {
      setStatus({ loading: false, granted: true });
      return;
    }

    try {
      let permissionsToCheck = [...CORE_PERMISSIONS];

      if (Platform.Version < 31) {
        permissionsToCheck = permissionsToCheck.filter(
          (p) => p !== PermissionsAndroid.PERMISSIONS.BLUETOOTH_SCAN
        );
      }

      const coreStatus = await Promise.all(
        permissionsToCheck.map((perm) => PermissionsAndroid.check(perm))
      );
      const missingCore = permissionsToCheck.filter((_, i) => !coreStatus[i]);

      if (missingCore.length > 0) {
        await PermissionsAndroid.requestMultiple(missingCore);
      }

      let notificationGranted = true;
      if (Platform.Version >= 33) {
        notificationGranted = await PermissionsAndroid.check(
          NOTIFICATION_PERMISSION
        );
        if (!notificationGranted) {
          const result = await PermissionsAndroid.request(
            NOTIFICATION_PERMISSION
          );
          notificationGranted = result === PermissionsAndroid.RESULTS.GRANTED;
        }
      }

      let dndGranted = false;
      try {
        dndGranted = !!(await VolumeManager.checkDndAccess());
      } catch (e) {
        console.warn("DND Access check failed:", e);
        dndGranted = false;
      }

      const finalCoreStatus = await Promise.all(
        permissionsToCheck.map((perm) => PermissionsAndroid.check(perm))
      );
      const allCoreGranted = finalCoreStatus.every(Boolean);

      if (Platform.Version >= 33) {
        notificationGranted = await PermissionsAndroid.check(
          NOTIFICATION_PERMISSION
        );
      }

      setStatus({
        loading: false,
        granted: !!(allCoreGranted && notificationGranted && dndGranted),
      });
    } catch (err) {
      console.error("Permission check error:", err);
      setStatus({ loading: false, granted: false });
    }
  }, []);

  useEffect(() => {
    checkAndRequestPermissions();

    const subscription = AppState.addEventListener("change", (nextAppState) => {
      if (nextAppState === "active") {
        checkAndRequestPermissions();
      }
    });

    return () => {
      subscription.remove();
    };
  }, [checkAndRequestPermissions]);

  return status;
};

export default usePermissions;
