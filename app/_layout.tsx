import InAppNotificationBanner from "@/components/common/InAppNotificationBanner";
import { PrinterWrapper } from "@/components/PrinterWrapper";
import useFirebaseMessaging from "@/hooks/useFirebaseMessaging";
import AppThemeProvider from "@/theme/ThemeProvider";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Slot } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { configureReanimatedLogger } from "react-native-reanimated";
import { SafeAreaView } from "react-native-safe-area-context";
import Toast from "react-native-toast-message";

const queryClient = new QueryClient();
const NotificationHandler = () => {
  useFirebaseMessaging();
  return null;
};

export default function RootLayout() {
  configureReanimatedLogger({
    strict: false,
  });
  return (
    <QueryClientProvider client={queryClient}>
      <AppThemeProvider>
        <PrinterWrapper>
          <SafeAreaView style={{ flex: 1 }} edges={["top", "left", "right"]}>
            <NotificationHandler />
            <Slot />
            <InAppNotificationBanner />
            <Toast />
            <StatusBar style="auto" />
          </SafeAreaView>
        </PrinterWrapper>
      </AppThemeProvider>
    </QueryClientProvider>
  );
}
