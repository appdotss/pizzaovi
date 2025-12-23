import React, { memo } from "react";
import { View } from "react-native";
import { formatPrice } from "@/utils";
import { vs, s } from "react-native-size-matters";
import ThemedText from "@/components/ThemedText";

interface ExtraChoice {
  name: string;
  extraChoiceItems?: Array<{
    name: string;
    price: string | number;
  }>;
}

interface Product {
  quantity: number;
  name: string;
  sub_product_name?: string;
  price: number;
  extraChoices?: ExtraChoice[];
}

interface ProductItemProps {
  product: Product;
  currencyCode: string;
  styles: any;
}

const ProductItem = memo<ProductItemProps>(
  ({ product, currencyCode, styles }) => (
    <View style={{ marginTop: vs(6) }}>
      <View style={styles.between}>
        <ThemedText style={[styles.text]}>
          {product.quantity} × {product.name}
          {product.sub_product_name ? ` (${product.sub_product_name})` : ""}
        </ThemedText>
        <ThemedText style={[styles.text, styles.bold]}>
          {formatPrice(product.price * product.quantity, currencyCode)}
        </ThemedText>
      </View>

      {product.extraChoices?.map((choice, cIndex) => (
        <View key={cIndex} style={{ marginLeft: s(12), marginTop: 2 }}>
          <ThemedText style={[styles.text, styles.bold]}>
            {choice.name}
          </ThemedText>
          {choice.extraChoiceItems?.map((item, iIndex) => (
            <View
              key={iIndex}
              style={[styles.between, { marginLeft: s(8), marginTop: 1 }]}
            >
              <ThemedText style={styles.text}>+ {item.name}</ThemedText>
              <ThemedText style={styles.text}>
                {formatPrice(Number(item.price), currencyCode)}
              </ThemedText>
            </View>
          ))}
        </View>
      ))}
    </View>
  )
);

ProductItem.displayName = "ProductItem";
export default ProductItem;
