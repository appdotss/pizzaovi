import React, { memo } from "react";
import { View, TouchableOpacity } from "react-native";
import { Dialog, Divider, Portal } from "react-native-paper";
import { RFValue } from "react-native-responsive-fontsize";
import common from "@/theme/common";
import { Theme } from "@/theme/ThemeProvider";
import ThemedText from "@/components/ThemedText";
import LoadingIndicator from "@/components/LoadingIndicator";
import { translation } from "@/types/appSetting";

interface AcceptedTime {
  id: string;
}

interface AcceptOrderDialogProps {
  visible: boolean;
  onClose: () => void;
  onAccept: (id: string) => void;
  acceptedTimes: AcceptedTime[];
  getTimeAfterMinutes: (id: string) => string;
  isLoading: boolean;
  translation: translation;
  styles: any;
  themeStyles: Theme;
}

const AcceptOrderDialog = memo<AcceptOrderDialogProps>(
  ({
    visible,
    onClose,
    onAccept,
    acceptedTimes,
    getTimeAfterMinutes,
    isLoading,
    translation,
    styles,
    themeStyles,
  }) => {
    return (
      <Portal>
        <Dialog visible={visible} onDismiss={onClose} style={styles.dialog}>
          <Dialog.Title
            style={[
              styles.dialogText,
              { textAlign: "center", marginTop: 10, marginBottom: 10 },
            ]}
          >
            {translation?.accept_order}
          </Dialog.Title>
          <Divider style={{ marginVertical: 14 }} />
          <Dialog.Content>
            {acceptedTimes.map((item, index) => (
              <View key={index}>
                <TouchableOpacity onPress={() => onAccept(item.id)}>
                  <ThemedText
                    style={[
                      styles.text,
                      {
                        fontSize: RFValue(16),
                        textAlign: "center",
                        marginTop: 10,
                        marginBottom: 10,
                      },
                    ]}
                  >
                    {getTimeAfterMinutes(item.id)}
                  </ThemedText>
                </TouchableOpacity>
              </View>
            ))}
          </Dialog.Content>
          <Dialog.Actions>
            {isLoading ? (
              <LoadingIndicator
                isLoading
                color={themeStyles.colors.text}
                backDropColor="transparent"
                size="small"
              />
            ) : (
              <TouchableOpacity
                onPress={onClose}
                style={{
                  width: "100%",
                  borderRadius: common.borderRadius.iconButton,
                  padding: 10,
                  backgroundColor: themeStyles.colors.divider,
                }}
              >
                <ThemedText
                  style={{ textAlign: "center", textTransform: "uppercase" }}
                >
                  {translation?.cancel}
                </ThemedText>
              </TouchableOpacity>
            )}
          </Dialog.Actions>
        </Dialog>
      </Portal>
    );
  }
);

export default AcceptOrderDialog;

AcceptOrderDialog.displayName = "AcceptOrderDialog";
