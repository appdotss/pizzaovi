import { logout } from "@/apis/adminApi";
import LogOutIconFill from "@/assets/svg/LogOutIconFill";
import { appLanguageAtom, appNotificationTokenAtom } from "@/atoms/appSetting";
import ModalDialog from "@/components/common/ModalDialog";
import { PUBLIC_ROUTES } from "@/constants/navigation";
import useErrorFun from "@/hooks/useErrorHandler";
import { Theme } from "@/theme/ThemeProvider";
import { clearStorage, storage } from "@/utils/mmkv";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "expo-router";
import { useAtomValue } from "jotai";
import React from "react";
import { useTheme } from "react-native-paper";
import { RFValue } from "react-native-responsive-fontsize";
import ThemedText from "../ThemedText";
type Props = {
  showLogoutDialog: boolean;
  setShowLogoutDialog: React.Dispatch<React.SetStateAction<boolean>>;
};
export default function LogoutModal({
  showLogoutDialog,
  setShowLogoutDialog,
}: Props) {
  const router = useRouter();
  const errorHandler = useErrorFun();
  const { colors } = useTheme() as Theme;
  const appNotificationToken = useAtomValue(appNotificationTokenAtom);
  const language = useAtomValue(appLanguageAtom);
  const translation = language?.translation || {};
  const queryClient = useQueryClient();

  const { mutate: logoutMutation, isPending } = useMutation({
    mutationFn: logout,
    onSuccess: () => {
      clearStorage();
      storage.remove("restaurant_id");
      queryClient.clear();
      router.replace(PUBLIC_ROUTES.LOGIN);
    },
    onError: (error: any) => {
      storage.remove("restaurant_id");
      errorHandler(error);
      clearStorage();
      queryClient.clear();
      router.replace(PUBLIC_ROUTES.LOGIN);
    },
  });
  const Logout = () => {
    logoutMutation({ device_token: appNotificationToken });
  };
  return (
    <ModalDialog
      visible={showLogoutDialog}
      closeDialog={() => setShowLogoutDialog(false)}
      handleYesPress={Logout}
      isPending={isPending}
      dialogTitle={<LogOutIconFill size={35} color={colors.text} />}
      dialogContent={
        <>
          <ThemedText
            style={{
              color: colors.text,
              fontSize: RFValue(15),
              textAlign: "center",
              padding: 10,
              fontFamily: "QuattrocentoSans_400Regular",
            }}
          >
            {translation?.are_you_sure_you_want_to_logout ||
              "Are you sure you want to logout?"}
          </ThemedText>
        </>
      }
      secondaryButtonText={translation?.cancel || "Cancel"}
      primaryButtonText={translation?.logout || "Logout"}
      buttonOrientation="horizontal"
      horizontalButtonPosition="left"
      verticalButtonPosition="bottom"
    />
  );
}
