import { Dimensions } from "react-native";
import { ms, s, vs } from "react-native-size-matters";
import { storage } from "./mmkv";

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get("window");

export const spacing = {
  xxxs: s(2),
  xxs: s(4),
  xs: s(8),
  sm: s(12),
  md: s(16),
  lg: s(24),
  xl: s(32),
  xl2: s(40),
  xl3: s(48),
  xl4: s(56),
};

export const sizes = {
  screen: {
    width: SCREEN_WIDTH,
    height: SCREEN_HEIGHT,
    halfWidth: SCREEN_WIDTH / 2,
    halfHeight: SCREEN_HEIGHT / 2,
  },

  button: {
    small: {
      height: vs(36),
      fontSize: ms(12),
    },
    medium: {
      height: vs(48),
      fontSize: ms(16),
    },
    large: {
      height: vs(56),
      fontSize: ms(18),
    },
  },

  input: {
    small: {
      height: vs(40),
      fontSize: ms(14),
    },
    medium: {
      height: vs(48),
      fontSize: ms(16),
    },
    large: {
      height: vs(56),
      fontSize: ms(18),
    },
  },

  icon: {
    xs: s(16),
    sm: s(20),
    md: s(24),
    lg: s(32),
    xl: s(40),
  },

  avatar: {
    small: s(32),
    medium: s(48),
    large: s(64),
    xlarge: s(96),
  },
  border: {
    radius: {
      xs: ms(4),
      sm: ms(8),
      md: ms(12),
      lg: ms(16),
      xl: ms(24),
    },
    width: {
      hairline: ms(0.5),
      thin: ms(1),
      medium: ms(2),
      thick: ms(3),
    },
  },

  typography: {
    fontSize: {
      xxxs: ms(10),
      xxs: ms(12),
      xs: ms(14),
      sm: ms(16),
      md: ms(18),
      lg: ms(20),
      xl: ms(24),
      xxl: ms(32),
      xxxl: ms(40),
    },
    lineHeight: {
      xxxs: vs(14),
      xxs: vs(16),
      xs: vs(20),
      sm: vs(24),
      md: vs(28),
      lg: vs(32),
      xl: vs(40),
      xxl: vs(48),
      xxxl: vs(56),
    },
  },
};

export const responsiveUtils = {
  widthPercentage: (percentage: number) => (SCREEN_WIDTH * percentage) / 100,

  heightPercentage: (percentage: number) => (SCREEN_HEIGHT * percentage) / 100,

  responsivePadding: (base: number) => ms(base),

  responsiveMargin: (base: number) => ms(base),
};
export const removeFromStorage = (key: string) => {
  storage.remove(key);
};
export const generateRandomString = (length: number = 8): string => {
  const characters =
    "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
  let result = "";
  const charactersLength = characters.length;

  for (let i = 0; i < length; i++) {
    result += characters.charAt(Math.floor(Math.random() * charactersLength));
  }

  return result;
};
