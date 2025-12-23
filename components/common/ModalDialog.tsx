import common from "@/theme/common";
import { Theme } from "@/theme/ThemeProvider";
import React from "react";
import { StyleSheet, View } from "react-native";
import { Dialog, Portal, useTheme } from "react-native-paper";
import { RFValue } from "react-native-responsive-fontsize";
import { ms } from "react-native-size-matters";
import ThemedButton from "./ThemedButton";

type ModalDialogProps = {
  visible: boolean;
  closeDialog: () => void;
  handleYesPress: () => void;
  isPending: boolean;
  dialogTitle: string | React.ReactNode;
  dialogContent: React.ReactNode;
  secondaryButtonText?: string;
  primaryButtonText?: string;
  buttonOrientation: "horizontal" | "vertical";
  verticalButtonPosition?: "top" | "bottom";
  horizontalButtonPosition?: "left" | "right";
  oneButton?: boolean;
};

export default function ModalDialog({
  visible,
  closeDialog,
  handleYesPress,
  isPending,
  dialogTitle,
  dialogContent,
  secondaryButtonText,
  primaryButtonText,
  buttonOrientation,
  verticalButtonPosition,
  horizontalButtonPosition,
  oneButton,
}: ModalDialogProps) {
  const { colors } = useTheme() as Theme;
  const styles = stylesCss(
    colors,
    buttonOrientation,
    verticalButtonPosition,
    horizontalButtonPosition
  );

  return (
    <Portal>
      <Dialog visible={visible} onDismiss={closeDialog} style={styles.dialog}>
        <Dialog.Title style={styles.title}>
          {typeof dialogTitle === "string" ? <>{dialogTitle}</> : dialogTitle}
        </Dialog.Title>
        <Dialog.Content style={styles.content}>{dialogContent}</Dialog.Content>
        <Dialog.Actions>
          {buttonOrientation === "horizontal" ? (
            <View style={styles.actionsHorizontal}>
              {!oneButton && (
                <ThemedButton
                  variant="secondary"
                  theme={{ colors: { primary: colors.black } }}
                  // style={[styles.btn, { backgroundColor: colors.secondary }]}
                  // labelStyle={[
                  //   styles.buttonLabel,
                  //   { color: colors.onSecondary },
                  // ]}
                  onPress={closeDialog}
                  maxFontSizeMultiplier={common.maxFontSizeMultiplier}
                >
                  {secondaryButtonText}
                </ThemedButton>
              )}
              <ThemedButton
                variant="primary"
                loading={isPending}
                theme={{ colors: { primary: colors.black } }}
                // style={[styles.btn, { backgroundColor: colors.primary }]}
                onPress={handleYesPress}
                maxFontSizeMultiplier={common.maxFontSizeMultiplier}
              >
                {primaryButtonText}
              </ThemedButton>
            </View>
          ) : (
            <View style={styles.actionsVertical}>
              {!oneButton && (
                <ThemedButton
                  theme={{ colors: { primary: colors.black } }}
                  // style={[styles.btn, { backgroundColor: colors.card }]}
                  variant="secondary"
                  onPress={closeDialog}
                  maxFontSizeMultiplier={common.maxFontSizeMultiplier}
                >
                  {secondaryButtonText}
                </ThemedButton>
              )}
              <ThemedButton
                loading={isPending}
                theme={{ colors: { primary: colors.black } }}
                variant="primary"
                onPress={handleYesPress}
                maxFontSizeMultiplier={common.maxFontSizeMultiplier}
              >
                {primaryButtonText}
              </ThemedButton>
            </View>
          )}
        </Dialog.Actions>
      </Dialog>
    </Portal>
  );
}

const stylesCss = (
  colors: Theme["colors"],
  orientation: "horizontal" | "vertical",
  verticalButtonPosition?: "top" | "bottom",
  horizontalButtonPosition?: "left" | "right"
) =>
  StyleSheet.create({
    dialog: {
      backgroundColor: colors.card,
      borderRadius: common.borderRadius.dialog,
    },
    title: {
      textAlign: "center",
    },
    content: {
      // paddingBottom: 0,
    },
    divider: {
      marginVertical: 8,
    },
    actionsHorizontal: {
      flexDirection:
        horizontalButtonPosition === "left" ? "row-reverse" : "row",
      justifyContent: "space-between",
      width: "100%",
      gap: 10,
    },
    actionsVertical: {
      flexDirection:
        verticalButtonPosition === "top" ? "column-reverse" : "column",
      alignItems: "stretch",
      width: "100%",
    },
    btn: {
      borderRadius: common.borderRadius.button,
      marginHorizontal: 5,
      marginVertical: 5,
      borderWidth: 1,
      justifyContent: "center",
      flexGrow: 1,
      flexShrink: 0,
    },
    buttonLabel: {
      textTransform: "capitalize",
      lineHeight: RFValue(20),
      fontSize: RFValue(12.5),
      fontFamily: "QuattrocentoSans_400Regular",
      padding: ms(3, 2),
    },
  });
