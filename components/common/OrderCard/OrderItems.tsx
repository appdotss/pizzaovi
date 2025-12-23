import { appLanguageAtom } from "@/atoms/appSetting";
import ThemedText from "@/components/ThemedText";
import { Theme } from "@/theme/ThemeProvider";
import { Product } from "@/types/order";
import { formatPrice } from "@/utils";
import { useAtomValue } from "jotai";
import React, { memo } from "react";
import { View } from "react-native";
import { vs } from "react-native-size-matters";
import ProductItem from "./ProductItem";

interface OrderItemsProps {
  products: Product[];
  currencyCode: string;
  shippingCharge: number;
  subTotal: number;
  total: number;
  styles: any;
  themeStyles: Theme;
  additionalCharge: number;
  tax: number;
  taxPercentage: number | string;
}

const OrderItems: React.FC<OrderItemsProps> = ({
  products,
  currencyCode,
  shippingCharge,
  subTotal,
  total,
  styles,
  themeStyles,
  additionalCharge,
  tax,
  taxPercentage,
}) => {
  const t = useAtomValue(appLanguageAtom)?.translation || {};
  return (
    <View style={styles.section}>
      <ThemedText style={[styles.text, styles.bold]}>Order Items</ThemedText>

      {products.map((product, pIndex) => (
        <ProductItem
          key={pIndex}
          product={product}
          currencyCode={currencyCode}
          styles={styles}
        />
      ))}

      <View
        style={[
          {
            marginTop: vs(6),
            borderTopWidth: 1,
            borderTopColor: themeStyles.colors.divider,
            paddingTop: vs(6),
            gap: vs(4),
          },
        ]}
      >
        <View style={[styles.between]}>
          <ThemedText style={[styles.text]}>Shipping charge</ThemedText>
          <ThemedText style={[styles.text]}>
            {formatPrice(shippingCharge, currencyCode)}
          </ThemedText>
        </View>
        {!!additionalCharge && (
          <View style={[styles.between]}>
            <ThemedText style={[styles.text]}>Additional charge</ThemedText>
            <ThemedText style={[styles.text]}>
              {formatPrice(additionalCharge, currencyCode)}
            </ThemedText>
          </View>
        )}
        {!!tax && (
          <View style={[styles.between]}>
            <ThemedText style={[styles.text]}>Tax {taxPercentage}%</ThemedText>
            <ThemedText style={[styles.text]}>
              {formatPrice(tax, currencyCode)}
            </ThemedText>
          </View>
        )}
        <View style={[styles.between]}>
          <ThemedText style={[styles.text]}>{t.subtotal_print}</ThemedText>
          <ThemedText style={[styles.text]}>
            {formatPrice(subTotal, currencyCode)}
          </ThemedText>
        </View>
        <View
          style={[
            styles.between,
            {
              marginTop: vs(6),
              borderTopWidth: 1,
              borderTopColor: themeStyles.colors.divider,
              paddingTop: vs(6),
            },
          ]}
        >
          <ThemedText style={[styles.textXl, styles.bold]}>
            {t.total}
          </ThemedText>
          <ThemedText style={[styles.textXl, styles.bold]}>
            {formatPrice(total, currencyCode)}
          </ThemedText>
        </View>
      </View>
    </View>
  );
};

export default memo(OrderItems);
