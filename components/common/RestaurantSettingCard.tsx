import { restaurantSettings } from "@/apis/adminApi";
import { appLanguageAtom } from "@/atoms/appSetting";
import { restaurantAtom } from "@/atoms/restaurantAtom";
import useErrorFun from "@/hooks/useErrorHandler";
import { Theme } from "@/theme/ThemeProvider";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useAtomValue } from "jotai";
import React, { useEffect, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { StyleSheet, View } from "react-native";
import { useTheme } from "react-native-paper";
import { RFValue } from "react-native-responsive-fontsize";
import ThemedText from "../ThemedText";
import CustomControlledSwitch from "./CustomControlledSwitch";
import ModalDialog from "./ModalDialog";
import SectionCardWrapper from "./SectionCardWrapper";

type FormValues = {
  is_pickup_closed: boolean;
  is_delivery_closed: boolean;
};

type SettingCardProps = {
  icon: React.ReactNode;
  dialogIcon: React.ReactNode;
  name: string;
  description: string;
  type: "pickup" | "delivery";
  is_pickup_closed?: boolean;
  is_delivery_closed?: boolean;
} & (
  | { type: "pickup"; is_pickup: boolean; is_delivery?: never }
  | { type: "delivery"; is_delivery: boolean; is_pickup?: never }
);

export default function RestaurantSettingCard({
  icon,
  dialogIcon,
  name,
  description,
  is_pickup = false,
  is_delivery = false,
  type,
  is_pickup_closed = false,
  is_delivery_closed = false,
}: SettingCardProps) {
  const queryClient = useQueryClient();
  const errorHandler = useErrorFun();
  const { colors } = useTheme() as Theme;
  const selectedRestaurant = useAtomValue(restaurantAtom);
  const styles = stylesCss(colors);
  const appLanguage = useAtomValue(appLanguageAtom);
  const translation = appLanguage?.translation || {};

  const { control, setValue } = useForm<FormValues>({
    defaultValues: {
      is_pickup_closed,
      is_delivery_closed,
    },
  });

  const [visible, setVisible] = useState(false);
  const [dialogType, setDialogType] = useState<"pickup" | "delivery">();
  const [pendingChange, setPendingChange] = useState<boolean | null>(null);

  useEffect(() => {
    setValue("is_pickup_closed", is_pickup_closed);
  }, [is_pickup_closed, setValue]);

  useEffect(() => {
    setValue("is_delivery_closed", is_delivery_closed);
  }, [is_delivery_closed, setValue]);

  const { mutate: restaurantSettingsMutation, isPending } = useMutation({
    mutationFn: restaurantSettings,
    onSuccess: () => {
      closeDialog();
      queryClient.resetQueries({
        queryKey: ["restaurant", selectedRestaurant?.uuid],
      });
    },
    onError: (error: any) => {
      queryClient.invalidateQueries({ queryKey: ["restaurant"] });
      errorHandler(error);
      closeDialog();
    },
  });

  const openDialog = (type: "pickup" | "delivery", newValue: boolean) => {
    setDialogType(type);
    setPendingChange(newValue);
    setVisible(true);
  };

  const closeDialog = () => {
    setVisible(false);
  };

  const handleYesPress = () => {
    if (!dialogType) return;
    restaurantSettingsMutation({
      type: dialogType,
      restaurant_id: selectedRestaurant?.uuid,
    });
  };

  const handleCardPress = () => {
    if (isPending) return;

    if (type === "pickup" && is_pickup) {
      const currentValue = is_pickup_closed;
      const newValue = !currentValue;
      openDialog("pickup", newValue);
    } else if (type === "delivery" && is_delivery) {
      const currentValue = is_delivery_closed;
      const newValue = !currentValue;
      openDialog("delivery", newValue);
    }
  };

  if (
    !(type === "pickup" && is_pickup) &&
    !(type === "delivery" && is_delivery)
  ) {
    return null;
  }

  const getDialogText = () => {
    if (dialogType === "delivery") {
      return {
        title: pendingChange
          ? translation?.close_delivery
          : translation?.reopen_delivery,
        description: pendingChange
          ? translation?.once_delivery_off
          : translation?.once_delivery_on,
      };
    }
    return {
      title: pendingChange
        ? translation?.close_pickup
        : translation?.reopen_pickup,
      description: pendingChange
        ? translation?.once_pickup_off
        : translation?.once_pickup_on,
    };
  };

  const { title: dialogTitleText, description: dialogDescriptionText } =
    getDialogText();

  return (
    <SectionCardWrapper style={styles.card} onPress={handleCardPress} pressable>
      <>
        <View style={styles.iconView}>{icon}</View>
        <View style={styles.contentView}>
          <ThemedText
            variant="variant"
            style={{ color: colors.text, fontSize: RFValue(14) }}
          >
            {name}
          </ThemedText>
          <ThemedText
            variant="caption"
            style={{ color: colors.gray, fontSize: RFValue(11) }}
          >
            {description}
          </ThemedText>
        </View>

        {type === "pickup" && is_pickup && (
          <View style={styles.switchView} pointerEvents="none">
            <Controller
              control={control}
              name="is_pickup_closed"
              render={({ field }) => (
                <CustomControlledSwitch
                  value={!field.value}
                  onValueChange={undefined} // Remove onValueChange to make it non-interactive
                  disabled={isPending}
                  size="small"
                  style={{
                    borderWidth: 1,
                    borderColor: colors.secondary,
                  }}
                  colors={{
                    activeTrack: colors.secondary,
                    inactiveTrack: "transparent",
                    activeThumb: colors.surface,
                    inactiveThumb: colors.secondary,
                  }}
                />
              )}
            />
          </View>
        )}

        {type === "delivery" && is_delivery && (
          <View style={styles.switchView} pointerEvents="none">
            <Controller
              control={control}
              name="is_delivery_closed"
              render={({ field }) => (
                <CustomControlledSwitch
                  value={!field.value}
                  onValueChange={undefined} // Remove onValueChange to make it non-interactive
                  disabled={isPending}
                  size="small"
                  style={{
                    borderWidth: 1,
                    borderColor: colors.secondary,
                  }}
                  colors={{
                    activeTrack: colors.secondary,
                    inactiveTrack: "transparent",
                    activeThumb: colors.surface,
                    inactiveThumb: colors.secondary,
                  }}
                />
              )}
            />
          </View>
        )}

        <ModalDialog
          visible={visible}
          closeDialog={closeDialog}
          handleYesPress={handleYesPress}
          isPending={isPending}
          dialogTitle={dialogIcon}
          dialogContent={
            <>
              <View style={styles.dialogTitle}>
                <ThemedText
                  style={{ fontSize: RFValue(20), color: colors.text }}
                >
                  {dialogTitleText}
                </ThemedText>
              </View>
              <View style={styles.dialogContent}>
                <ThemedText style={styles.dialogDescription}>
                  {dialogDescriptionText}
                </ThemedText>
              </View>
            </>
          }
          secondaryButtonText={translation?.cancel}
          primaryButtonText={translation?.yes}
          buttonOrientation="horizontal"
          horizontalButtonPosition="left"
          verticalButtonPosition="bottom"
        />
      </>
    </SectionCardWrapper>
  );
}

const stylesCss = (colors: Theme["colors"]) =>
  StyleSheet.create({
    card: {
      flexDirection: "row",
      alignItems: "center",
    },
    iconView: { flex: 0.6 },
    contentView: { flex: 3 },
    switchView: { flex: 1, alignItems: "flex-end" },
    dialogTitle: {
      alignItems: "center",
      justifyContent: "center",
      padding: 8,
    },
    dialogContent: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "center",
    },
    dialogDescription: {
      marginLeft: 12,
      fontSize: RFValue(13),
      color: colors.gray,
      textAlign: "center",
    },
  });
