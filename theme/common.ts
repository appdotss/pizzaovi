import { RFValue } from "react-native-responsive-fontsize";
import { s } from "react-native-size-matters";
import { padding } from "./ThemeProvider";

export default {
  paddingHorizontal: padding.md,
  pageSpacing: s(10),
  sectionSpacing: s(10),
  listSpacing: s(8),
  listVerticalSpacing: s(4),
  maxFontSizeMultiplier: 1,
  headerIconSize: RFValue(12),
  headerIconSizeWithoutBorder: RFValue(20),
  accordionArrowSize: RFValue(12),
  commonIconSize: RFValue(13),
  borderRadius: {
    base: 12,
    input: 28,
    card: 20,
    dialog: 25,
    cardMd: 16,
    button: 25,
    badge: 8,
    chip: 25,
    iconButton: 8,
  },
};
