import { appLanguageAtom } from "@/atoms/appSetting";
import { Theme } from "@/theme/ThemeProvider";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import NetInfo from "@react-native-community/netinfo";
import * as Updates from "expo-updates";
import { useAtomValue } from "jotai";
import React, { useEffect, useState } from "react";
import { useTheme } from "react-native-paper";
import ModalDialog from "./common/ModalDialog";
import { View } from "react-native";

export function withNetworkStatus(WrappedComponent: React.ComponentType<any>) {
  return function NetworkStatusWrapper(props: any) {
    const { colors } = useTheme() as Theme;
    const appLanguage = useAtomValue(appLanguageAtom);
    const translation = appLanguage?.translation || {};
    const [isConnected, setIsConnected] = useState(true);
    const [visible, setVisible] = useState(false);

    const hideDialog = () => setVisible(false);
    const showDialog = () => setVisible(true);

    useEffect(() => {
      const unsubscribe = NetInfo.addEventListener((state) => {
        setIsConnected(state.isConnected as boolean);
        if (!state.isConnected) {
          showDialog();
        } else {
          hideDialog();
        }
      });

      return () => unsubscribe();
    }, []);

    const handleTryAgain = async () => {
      try {
        await Updates.reloadAsync();
      } catch (error) {
        console.error("Error reloading the app:", error);
      }
    };

    return (
      <>
        <WrappedComponent {...props} isConnected={isConnected} />
        <ModalDialog
          visible={visible}
          closeDialog={hideDialog}
          handleYesPress={handleTryAgain}
          isPending={false}
          oneButton
          dialogTitle={translation?.no_internet_connection}
          dialogContent={
            <View
              style={{
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <MaterialCommunityIcons
                name="network-strength-off"
                size={24}
                color={colors.text}
              />
            </View>
          }
          secondaryButtonText="Cancel"
          primaryButtonText={translation?.try_again}
          buttonOrientation="horizontal"
          horizontalButtonPosition="right"
        />
      </>
    );
  };
}
