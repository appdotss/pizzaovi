import React, { memo } from "react";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import { RFValue } from "react-native-responsive-fontsize";
import { Theme } from "@/theme/ThemeProvider";
import ModalDialog from "../ModalDialog";
import ThemedText from "@/components/ThemedText";

interface PrinterOfflineDialogProps {
  visible: boolean;
  onClose: () => void;
  translation: any;
  themeStyles: Theme;
}

const PrinterOfflineDialog = memo<PrinterOfflineDialogProps>(
  ({ visible, onClose, translation, themeStyles }) => (
    <ModalDialog
      oneButton
      visible={visible}
      closeDialog={onClose}
      handleYesPress={onClose}
      isPending={false}
      dialogTitle={
        <MaterialCommunityIcons
          name="printer-off"
          size={35}
          color={themeStyles.colors.error}
        />
      }
      dialogContent={
        <ThemedText
          style={{
            color: themeStyles.colors.text,
            fontSize: RFValue(16),
            fontFamily: "EBGaramond_600SemiBold",
            textAlign: "center",
            padding: 10,
          }}
        >
          {translation?.no_printer_selected ||
            "No printer selected. Please select printer to print."}
        </ThemedText>
      }
      primaryButtonText={translation?.okay || "Okay"}
      buttonOrientation="vertical"
      verticalButtonPosition="top"
    />
  )
);

export default PrinterOfflineDialog;

PrinterOfflineDialog.displayName = "PrinterOfflineDialog";
