import { APP_NAME } from "@/constants";
import { translation } from "@/types/appSetting";
import { formatPrice } from "@/utils";
import { printerLogger } from "@/utils/printerLogger";
import EzPrinter, {
  AlignmentType,
  FontSize,
} from "react-native-expo-ezprinter";

export const getEzPrinterStatus = async (): Promise<boolean> => {
  try {
    printerLogger.log("Checking Goodcom printer support...");
    const isSupport = await EzPrinter.isDeviceSupport();
    printerLogger.log(`Goodcom support check result: ${isSupport}`);
    if (isSupport === "true") {
      return true;
    }
  } catch (error: any) {
    printerLogger.log(`Goodcom support check error: ${error.message}`);
    console.log("EZ Printer Status Error", error);
    return false;
  }
  return false;
};

export const printOrderEzPrinter = async (
  orderData: any,
  translation: translation,
  products: any
): Promise<void> => {
  try {
    printerLogger.log("Starting Goodcom print job...");
    printerLogger.log(`Order No: ${orderData?.order_no}`);

    EzPrinter.drawCustom(
      (translation?.app_name || APP_NAME).toUpperCase(),
      FontSize.BigBold,
      AlignmentType.Center
    );

    EzPrinter.drawNewLine();
    EzPrinter.drawCustom(
      orderData?.order_date,
      FontSize.Default,
      AlignmentType.Center
    );
    EzPrinter.drawCustom(
      `${translation?.order_no || "Order No:"} ${orderData?.order_no}`,
      FontSize.Default,
      AlignmentType.Center
    );
    EzPrinter.drawOneLine(FontSize.SmallBold);

    EzPrinter.drawCustom(
      orderData?.restaurant_name,
      FontSize.MediumBold,
      AlignmentType.Center
    );

    EzPrinter.drawOneLine(FontSize.SmallBold);

    EzPrinter.drawCustom(
      orderData?.shipping,
      FontSize.Default,
      AlignmentType.Center
    );
    EzPrinter.drawCustom(
      translation?.expected_time || "Expected Time:",
      FontSize.MediumBold,
      AlignmentType.Center
    );
    EzPrinter.drawCustom(
      orderData?.expected_time,
      FontSize.Default,
      AlignmentType.Center
    );

    EzPrinter.drawOneLine(FontSize.SmallBold);

    for (const product of products) {
      EzPrinter.drawLeftRight(
        `${product?.quantity} x ${product?.name}${
          product?.sub_product_name ? ` (${product?.sub_product_name})` : ""
        }`,
        FontSize.Default,
        formatPrice(
          product?.price * product?.quantity,
          orderData?.currency_code
        ),
        FontSize.Default
      );

      if (product?.extraChoices) {
        for (const choice of product.extraChoices) {
          EzPrinter.drawCustom(
            choice.name,
            FontSize.SmallBold,
            AlignmentType.Left
          );
          if (choice.extraChoiceItems) {
            for (const item of choice.extraChoiceItems) {
              EzPrinter.drawLeftRight(
                ` + ${item.name}`,
                FontSize.Default,
                formatPrice(Number(item.price), orderData?.currency_code),
                FontSize.Default
              );
            }
          }
        }
      }
    }

    EzPrinter.drawOneLine(FontSize.SmallBold);
    EzPrinter.drawNewLine();

    if (orderData?.shipping_charge) {
      EzPrinter.drawLeftRight(
        "Shipping charge",
        FontSize.Default,
        formatPrice(orderData?.shipping_charge, orderData?.currency_code),
        FontSize.Default
      );
    }

    if (orderData?.additional_charge) {
      EzPrinter.drawLeftRight(
        "Additional charge",
        FontSize.Default,
        formatPrice(orderData?.additional_charge, orderData?.currency_code),
        FontSize.Default
      );
    }

    if (orderData?.tax) {
      EzPrinter.drawLeftRight(
        `Tax ${orderData?.tax_percentage}%`,
        FontSize.Default,
        formatPrice(orderData?.tax, orderData?.currency_code),
        FontSize.Default
      );
    }

    EzPrinter.drawLeftRight(
      translation?.subtotal_print || "Subtotal",
      FontSize.SmallBold,
      formatPrice(orderData?.sub_total, orderData?.currency_code),
      FontSize.SmallBold
    );

    EzPrinter.drawLeftRight(
      `${
        translation?.total || "Total"
      } ${orderData?.currency_code.toUpperCase()}`,
      FontSize.SmallBold,
      formatPrice(orderData?.total, orderData?.currency_code),
      FontSize.SmallBold
    );

    EzPrinter.drawOneLine(FontSize.SmallBold);

    EzPrinter.drawCustom(
      orderData?.user_name,
      FontSize.Default,
      AlignmentType.Center
    );
    EzPrinter.drawNewLine();
    EzPrinter.drawText(
      translation?.phone_print || "Phone: ",
      FontSize.SmallBold,
      "",
      FontSize.Default,
      orderData?.contact_number,
      FontSize.Default
    );

    if (orderData?.address) {
      EzPrinter.drawNewLine();
      EzPrinter.drawCustom(
        orderData?.address,
        FontSize.Default,
        AlignmentType.Center
      );
    }

    if (orderData?.distance) {
      EzPrinter.drawText(
        translation?.distance_to_customer || "Distance: ",
        FontSize.SmallBold,
        "",
        FontSize.Default,
        orderData?.distance,
        FontSize.Default
      );
    }

    EzPrinter.drawText(
      translation?.pre_order || "Previous order: ",
      FontSize.SmallBold,
      "",
      FontSize.Default,
      orderData?.previous_order,
      FontSize.Default
    );

    if (orderData?.comments) {
      EzPrinter.drawText(
        translation?.comment || "Comments: ",
        FontSize.SmallBold,
        "",
        FontSize.Default,
        orderData?.comments,
        FontSize.Default
      );
      EzPrinter.drawNewLine();
    }

    EzPrinter.drawOneLine(FontSize.SmallBold);

    EzPrinter.drawCustom(
      orderData?.payment_status,
      FontSize.BigBold,
      AlignmentType.Center
    );
    EzPrinter.drawCustom(
      orderData?.payment_type,
      FontSize.Default,
      AlignmentType.Center
    );

    EzPrinter.drawOneLine(FontSize.SmallBold);

    EzPrinter.drawCustom(
      `${translation?.accepted_time} ${orderData?.expected_time}`,
      FontSize.Default,
      AlignmentType.Center
    );
    EzPrinter.drawCustom(
      orderData?.for_now,
      FontSize.Default,
      AlignmentType.Center
    );
    EzPrinter.drawNewLine();

    printerLogger.log("Sending print command to device...");
    EzPrinter.printText(true);
    printerLogger.log("Print command sent successfully.");
  } catch (error: any) {
    printerLogger.log(`EzPrinter Print Error: ${error.message}`);
    console.error("EzPrinter Print Error:", error);
    throw error;
  }
};
