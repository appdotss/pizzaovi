import { APP_NAME } from "@/constants";
import { translation } from "@/types/appSetting";
import { formatPriceWithoutCurrency } from "@/utils";
import { Alert } from "react-native";
import { Printer, PrinterConstants } from "react-native-esc-pos-printer";

const LINE_SEPARATOR = "-".repeat(48);

import { validatePrinterStatus } from "./epsonStatusValidator";

export const createEpsonPrinter = (printerInfo: any): Printer | null => {
  if (!printerInfo?.target) return null;
  return new Printer({
    target: printerInfo.target,
    deviceName: printerInfo.deviceName,
  });
};

export const getEpsonPrinterStatus = async (
  printer: Printer,
  translation: translation
): Promise<boolean> => {
  try {
    const printerStatus = await printer.getStatus();

    const { ok, errors } = validatePrinterStatus(printerStatus, translation);

    if (!ok) {
      const relevantErrors = errors.filter(
        (e) => e.title !== "Printer Offline"
      );
      const errorsToShow = relevantErrors.length > 0 ? relevantErrors : errors;

      const title =
        errorsToShow.length > 1 ? "Printer Error" : errorsToShow[0].title;
      const message = errorsToShow.map((e) => e.message).join("\n");

      Alert.alert(title, message, [{ text: "OK" }]);
      return false;
    }
  } catch (e) {}

  return true;
};

export const printOrderEpson = async (
  printer: Printer,
  orderData: any,
  translation: translation,
  products: any
): Promise<void> => {
  await printer.addQueueTask(async () => {
    await Printer.tryToConnectUntil(printer, (status: any) => {
      return status.online.statusCode === PrinterConstants.TRUE;
    });

    await printer.addTextAlign(PrinterConstants.ALIGN_CENTER);
    await printer.addTextSize({ width: 2.5, height: 2 });
    await printer.addTextStyle({ em: PrinterConstants.TRUE });
    await printer.addTextSmooth(PrinterConstants.TRUE);
    await printer.addText((translation?.app_name || APP_NAME).toUpperCase());
    await printer.addFeedLine(2);

    await printer.addTextStyle();
    await printer.addTextSize({ width: 1, height: 1 });
    await printer.addTextAlign(PrinterConstants.ALIGN_CENTER);
    await printer.addFeedLine();
    await printer.addText(orderData?.order_date);
    await printer.addFeedLine();
    await printer.addText(
      `${translation?.order_no || "Order No:"} ${orderData?.order_no}`
    );
    await printer.addFeedLine();

    await printer.addTextAlign(0);
    await printer.addText(LINE_SEPARATOR);
    await printer.addFeedLine();

    await printer.addTextStyle({ em: PrinterConstants.TRUE });
    await printer.addTextAlign(PrinterConstants.ALIGN_CENTER);
    await printer.addText(orderData?.restaurant_name);
    await printer.addFeedLine();

    await printer.addTextAlign(0);
    await printer.addText(LINE_SEPARATOR);
    await printer.addFeedLine();

    await printer.addTextAlign(PrinterConstants.ALIGN_CENTER);
    await printer.addText(orderData?.shipping);
    await printer.addFeedLine();
    await printer.addText(translation?.expected_time || "Expected Time:");
    await printer.addTextStyle();
    await printer.addFeedLine();
    await printer.addText(orderData?.expected_time);
    await printer.addFeedLine();

    await printer.addTextAlign(0);
    await printer.addText(LINE_SEPARATOR);
    await printer.addFeedLine();

    await printer.addTextAlign(PrinterConstants.ALIGN_CENTER);
    await printer.addTextStyle({ em: PrinterConstants.TRUE });

    for (const product of products) {
      await Printer.addTextLine(printer, {
        left: `${product?.quantity} x ${product?.name}`,
        right: formatPriceWithoutCurrency(product?.price),
        gapSymbol: " ",
      });
      await printer.addFeedLine();
    }

    await printer.addTextAlign(0);
    await printer.addText(LINE_SEPARATOR);
    await printer.addFeedLine();

    await printer.addTextStyle({ em: PrinterConstants.FALSE });
    await Printer.addTextLine(printer, {
      left: translation?.subtotal_print || "Subtotal",
      right: formatPriceWithoutCurrency(orderData?.sub_total),
      gapSymbol: " ",
    });

    await printer.addTextStyle({ em: PrinterConstants.TRUE });
    await Printer.addTextLine(printer, {
      left: `${
        translation?.total || "Total"
      } ${orderData?.currency_code.toUpperCase()}`,
      right: formatPriceWithoutCurrency(orderData?.total),
      gapSymbol: " ",
    });

    await printer.addTextStyle();
    await printer.addTextAlign(PrinterConstants.ALIGN_CENTER);
    await printer.addFeedLine();

    await printer.addTextAlign(0);
    await printer.addText(LINE_SEPARATOR);
    await printer.addFeedLine();

    await printer.addTextAlign(PrinterConstants.ALIGN_CENTER);
    await printer.addText(orderData?.user_name);
    await printer.addFeedLine();

    await printer.addTextStyle({ em: PrinterConstants.TRUE });
    await printer.addText(translation?.phone_print || "Phone: ");
    await printer.addTextStyle();
    await printer.addText(orderData?.contact_number);

    if (orderData?.address) {
      await printer.addFeedLine();
      await printer.addTextStyle();
      await printer.addText(orderData?.address);
    }

    if (orderData?.distance) {
      await printer.addFeedLine();
      await printer.addTextStyle({ em: PrinterConstants.TRUE });
      await printer.addText(translation?.distance_to_customer || "Distance: ");
      await printer.addTextStyle();
      await printer.addText(orderData?.distance);
    }

    await printer.addFeedLine();
    await printer.addTextStyle({ em: PrinterConstants.TRUE });
    await printer.addText(translation?.pre_order || "Previous order: ");
    await printer.addTextStyle();
    await printer.addText(orderData?.previous_order);
    await printer.addFeedLine();

    if (orderData?.comments) {
      await printer.addTextStyle({ em: PrinterConstants.TRUE });
      await printer.addText(translation?.comment || "Comments: ");
      await printer.addTextStyle();
      await printer.addText(orderData?.comments);
      await printer.addFeedLine();
    }

    await printer.addTextAlign(0);
    await printer.addText(LINE_SEPARATOR);
    await printer.addFeedLine();

    await printer.addTextAlign(PrinterConstants.ALIGN_CENTER);
    await printer.addTextSize({ width: 2, height: 2 });
    await printer.addTextStyle({ em: PrinterConstants.TRUE });
    await printer.addText(orderData?.payment_status);
    await printer.addTextSize({ width: 1, height: 1 });
    await printer.addFeedLine();

    await printer.addTextStyle();
    await printer.addText(orderData?.payment_type);
    await printer.addFeedLine();

    await printer.addTextSize({ width: 2, height: 2 });
    await printer.addTextAlign(0);
    await printer.addText("-".repeat(24));
    await printer.addTextAlign(PrinterConstants.ALIGN_CENTER);
    await printer.addText("-".repeat(24));
    await printer.addFeedLine();

    await printer.addTextAlign(PrinterConstants.ALIGN_CENTER);
    await printer.addTextSize({ width: 1, height: 1 });
    await printer.addText(
      `${translation?.accepted_time} ${orderData?.expected_time}`
    );
    await printer.addFeedLine();
    await printer.addText(orderData?.for_now);
    await printer.addFeedLine(2);

    await printer.addCut();
    await printer.sendData();
    await printer.disconnect();
  });
};

export const disconnectEpsonPrinter = async (printer: Printer) => {
  try {
    await printer.addCut();
    await printer.disconnect();
  } catch (e) {}
};
