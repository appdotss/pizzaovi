import LoadingIndicator from "@/components/LoadingIndicator";
import ThemedText from "@/components/ThemedText";
import common from "@/theme/common";
import { Theme } from "@/theme/ThemeProvider";
import React, { memo } from "react";
import { TouchableOpacity, View } from "react-native";
import { Dialog, Divider, Portal } from "react-native-paper";
import { RFValue } from "react-native-responsive-fontsize";

interface RejectReason {
  id: number;
  message: string;
}

interface RejectOrderDialogProps {
  visible: boolean;
  onClose: () => void;
  onReject: (id: number) => void;
  rejectReasons: RejectReason[];
  translation: any;
  styles: any;
  isLoading: boolean;
  themeStyles: Theme;
}

const RejectOrderDialog = memo<RejectOrderDialogProps>(
  ({
    visible,
    onClose,
    onReject,
    rejectReasons,
    translation,
    styles,
    isLoading,
    themeStyles,
  }) => (
    <Portal>
      <Dialog visible={visible} onDismiss={onClose} style={styles.dialog}>
        <Dialog.Title
          style={[
            styles.dialogText,
            { textAlign: "center", marginTop: 10, marginBottom: 10 },
          ]}
        >
          {translation?.reject_order}
        </Dialog.Title>
        <Divider style={styles.divider} />
        <Dialog.Content>
          {rejectReasons.map((item, index) => (
            <View key={index}>
              <TouchableOpacity onPress={() => onReject(item.id)}>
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
                  {item.message}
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
  )
);

export default RejectOrderDialog;

RejectOrderDialog.displayName = "RejectOrderDialog";
