import { APP_NAME } from "@/constants";
import { translation } from "@/types/appSetting";
import { formatPriceWithoutCurrency } from "@/utils";
import { Alert, PermissionsAndroid, Platform } from "react-native";
import {
  InterfaceType,
  StarConnectionSettings,
  StarPrinter,
  StarXpandCommand,
} from "react-native-star-io-fork";

const LINE_SEPARATOR = "-".repeat(48);

export const getStarInterfaceType = (type: string): InterfaceType => {
  switch (type?.toLowerCase()) {
    case "lan":
    case "tcp":
      return InterfaceType.Lan;
    case "bluetooth":
      return InterfaceType.Bluetooth;
    case "bluetoothle":
      return InterfaceType.BluetoothLE;
    case "usb":
      return InterfaceType.Usb;
    default:
      return InterfaceType.Lan;
  }
};

export const createStarPrinter = (printerInfo: any): StarPrinter | null => {
  if (!printerInfo?.target) return null;

  const settings = new StarConnectionSettings();
  settings.interfaceType = getStarInterfaceType(printerInfo.interfaceType);
  settings.identifier = printerInfo.target;

  return new StarPrinter(settings);
};

export const checkBluetoothPermission = async (
  interfaceType: InterfaceType
): Promise<boolean> => {
  if (Platform.OS === "android" && Platform.Version >= 31) {
    if (interfaceType === InterfaceType.Bluetooth) {
      try {
        const hasPermission = await PermissionsAndroid.check(
          PermissionsAndroid.PERMISSIONS.BLUETOOTH_CONNECT
        );

        if (!hasPermission) {
          const status = await PermissionsAndroid.request(
            PermissionsAndroid.PERMISSIONS.BLUETOOTH_CONNECT
          );
          return status === PermissionsAndroid.RESULTS.GRANTED;
        }
      } catch (err) {
        console.warn(err);
        return false;
      }
    }
  }
  return true;
};

export const getStarPrinterStatus = async (
  printer: StarPrinter,
  translation: translation
): Promise<boolean> => {
  try {
    await printer.open();
    const status = await printer.getStatus();
    await printer.close();

    if (status.coverOpen) {
      Alert.alert(
        "Printer Cover",
        translation?.handlingmsg_err_cover_open || "Printer cover is open.",
        [{ text: "OK" }]
      );
      return false;
    }

    if (status.paperEmpty) {
      Alert.alert(
        "Print Error",
        translation?.handlingmsg_err_receipt_end || "Printer paper is empty.",
        [{ text: "OK" }]
      );
      return false;
    }

    return true;
  } catch (error) {
    console.log("Star Printer Status Error", error);
    return true;
  }
};

const formatTextLine = (left: string, right: string, width: number = 48) => {
  const space = Math.max(0, width - left.length - right.length);
  return `${left}${" ".repeat(space)}${right}\n`;
};

export const printOrderStar = async (
  printer: StarPrinter,
  orderData: any,
  translation: translation,
  products: any,
  interfaceType: string
): Promise<void> => {
  const starInterfaceType = getStarInterfaceType(interfaceType);
  const hasPermission = await checkBluetoothPermission(starInterfaceType);

  if (!hasPermission) {
    Alert.alert(
      "Permission Error",
      "You have to allow Nearby devices to use the Bluetooth printer",
      [{ text: "OK" }]
    );
    return;
  }

  try {
    await printer.open();

    const builder = new StarXpandCommand.StarXpandCommandBuilder();
    const doc = new StarXpandCommand.DocumentBuilder();
    const printBuilder = new StarXpandCommand.PrinterBuilder();

    printBuilder.add(
      new StarXpandCommand.PrinterBuilder()
        .styleAlignment(StarXpandCommand.Printer.Alignment.Center)
        .styleBold(true)
        .styleMagnification(new StarXpandCommand.MagnificationParameter(2, 2))
        .actionPrintText(
          (translation?.app_name || APP_NAME).toUpperCase() + "\n"
        )
    );

    printBuilder.actionFeedLine(2);

    printBuilder.add(
      new StarXpandCommand.PrinterBuilder()
        .styleAlignment(StarXpandCommand.Printer.Alignment.Center)
        .actionPrintText(orderData?.order_date + "\n")
    );

    printBuilder.add(
      new StarXpandCommand.PrinterBuilder()
        .styleAlignment(StarXpandCommand.Printer.Alignment.Center)
        .actionPrintText(
          `${translation?.order_no || "Order No:"} ${orderData?.order_no}\n`
        )
    );

    printBuilder.actionPrintText(LINE_SEPARATOR + "\n");

    printBuilder.add(
      new StarXpandCommand.PrinterBuilder()
        .styleAlignment(StarXpandCommand.Printer.Alignment.Center)
        .styleBold(true)
        .actionPrintText(orderData?.restaurant_name + "\n")
    );

    printBuilder.actionPrintText(LINE_SEPARATOR + "\n");

    printBuilder.add(
      new StarXpandCommand.PrinterBuilder()
        .styleAlignment(StarXpandCommand.Printer.Alignment.Center)
        .actionPrintText(orderData?.shipping + "\n")
    );

    printBuilder.add(
      new StarXpandCommand.PrinterBuilder()
        .styleAlignment(StarXpandCommand.Printer.Alignment.Center)
        .actionPrintText(
          (translation?.expected_time || "Expected Time:") + "\n"
        )
    );

    printBuilder.add(
      new StarXpandCommand.PrinterBuilder()
        .styleAlignment(StarXpandCommand.Printer.Alignment.Center)
        .actionPrintText(orderData?.expected_time + "\n")
    );

    printBuilder.actionPrintText(LINE_SEPARATOR + "\n");

    printBuilder.add(
      new StarXpandCommand.PrinterBuilder()
        .styleAlignment(StarXpandCommand.Printer.Alignment.Center)
        .styleBold(true)
    );

    printBuilder.actionPrintText(LINE_SEPARATOR + "\n");

    for (const product of products) {
      printBuilder.add(
        new StarXpandCommand.PrinterBuilder()
          .styleBold(true)
          .actionPrintText(
            formatTextLine(
              `${product?.quantity} x ${product?.name}`,
              formatPriceWithoutCurrency(product?.price)
            )
          )
      );
    }

    printBuilder.actionPrintText(LINE_SEPARATOR + "\n");

    printBuilder.actionPrintText(
      formatTextLine(
        translation?.subtotal_print || "Subtotal",
        formatPriceWithoutCurrency(orderData?.sub_total)
      )
    );

    printBuilder.add(
      new StarXpandCommand.PrinterBuilder()
        .styleBold(true)
        .actionPrintText(
          formatTextLine(
            `${
              translation?.total || "Total"
            } ${orderData?.currency_code.toUpperCase()}`,
            formatPriceWithoutCurrency(orderData?.total)
          )
        )
    );

    printBuilder.actionFeedLine(1);
    printBuilder.actionPrintText(LINE_SEPARATOR + "\n");

    printBuilder.add(
      new StarXpandCommand.PrinterBuilder()
        .styleAlignment(StarXpandCommand.Printer.Alignment.Center)
        .actionPrintText(orderData?.user_name + "\n")
    );

    printBuilder.add(
      new StarXpandCommand.PrinterBuilder()
        .styleBold(true)
        .actionPrintText(translation?.phone_print || "Phone: ")
    );
    printBuilder.actionPrintText(orderData?.contact_number + "\n");

    if (orderData?.address) {
      printBuilder.actionFeedLine(1);
      printBuilder.actionPrintText(orderData?.address + "\n");
    }

    if (orderData?.distance) {
      printBuilder.actionFeedLine(1);
      printBuilder.add(
        new StarXpandCommand.PrinterBuilder()
          .styleBold(true)
          .actionPrintText(translation?.distance_to_customer || "Distance: ")
      );
      printBuilder.actionPrintText(orderData?.distance + "\n");
    }

    printBuilder.actionFeedLine(1);
    printBuilder.add(
      new StarXpandCommand.PrinterBuilder()
        .styleBold(true)
        .actionPrintText(translation?.pre_order || "Previous order: ")
    );
    printBuilder.actionPrintText(orderData?.previous_order + "\n");

    if (orderData?.comments) {
      printBuilder.add(
        new StarXpandCommand.PrinterBuilder()
          .styleBold(true)
          .actionPrintText(translation?.comment || "Comments: ")
      );
      printBuilder.actionPrintText(orderData?.comments + "\n");
    }

    printBuilder.actionPrintText(LINE_SEPARATOR + "\n");

    printBuilder.add(
      new StarXpandCommand.PrinterBuilder()
        .styleAlignment(StarXpandCommand.Printer.Alignment.Center)
        .styleBold(true)
        .styleMagnification(new StarXpandCommand.MagnificationParameter(2, 2))
        .actionPrintText(orderData?.payment_status + "\n")
    );

    printBuilder.add(
      new StarXpandCommand.PrinterBuilder()
        .styleAlignment(StarXpandCommand.Printer.Alignment.Center)
        .styleMagnification(new StarXpandCommand.MagnificationParameter(1, 1))
        .actionPrintText(orderData?.payment_type + "\n")
    );

    printBuilder.add(
      new StarXpandCommand.PrinterBuilder()
        .styleMagnification(new StarXpandCommand.MagnificationParameter(2, 2))
        .actionPrintText("-".repeat(24) + "\n")
    );

    printBuilder.add(
      new StarXpandCommand.PrinterBuilder()
        .styleAlignment(StarXpandCommand.Printer.Alignment.Center)
        .styleMagnification(new StarXpandCommand.MagnificationParameter(1, 1))
        .actionPrintText(
          `${translation?.accepted_time} ${orderData?.expected_time}\n`
        )
    );

    printBuilder.actionPrintText(orderData?.for_now + "\n");
    printBuilder.actionFeedLine(2);
    printBuilder.actionCut(StarXpandCommand.Printer.CutType.Partial);

    doc.addPrinter(printBuilder);
    builder.addDocument(doc);

    const commands = await builder.getCommands();
    await printer.print(commands);
  } finally {
    await printer.close();
    await printer.dispose();
  }
};
