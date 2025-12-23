import { commonAtom } from "@/atoms/commonAtom";
import Header from "@/components/common/Header";
import LoadingIndicator from "@/components/LoadingIndicator";
import ThemedText from "@/components/ThemedText";
import common from "@/theme/common";
import { Theme } from "@/theme/ThemeProvider";
import { pageContent } from "@/types/common";
import Axios from "@/utils/Axios";
import Ionicons from "@expo/vector-icons/Ionicons";
import { useQuery } from "@tanstack/react-query";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useAtomValue } from "jotai";
import React from "react";
import { FlatList, useWindowDimensions, View } from "react-native";
import { useTheme } from "react-native-paper";
import RenderHTML from "react-native-render-html";
import { RFValue } from "react-native-responsive-fontsize";

export default function OtherPages() {
  const { pageTitle } = useLocalSearchParams();
  const { width } = useWindowDimensions();
  // const appLanguage = useAtomValue(appLanguageAtom);
  const { other_page: pageUrl = "" } = useAtomValue(commonAtom);
  const { colors } = useTheme() as Theme;
  // const translation = appLanguage?.translation || {};
  const router = useRouter();
  const handleBackPress = () => router.back();
  const { data: OtherPagesData, isLoading: pageLoading } = useQuery({
    queryKey: [pageTitle || "other-pages"],
    queryFn: async (): Promise<pageContent> => {
      const res = await Axios.get(`${pageUrl}`);
      return res.data;
    },
  });
  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <Header
        title={pageTitle as string}
        leftIcon={{
          icon: (
            <Ionicons
              name="chevron-back"
              size={common.headerIconSize}
              color={colors.navGray}
            />
          ),
          onPress: handleBackPress,
        }}
        titleStyle={{ color: colors.text }}
        subtitleStyle={{ color: colors.gray }}
        containerStyle={{ backgroundColor: "transparent" }}
        titlePosition="center"
      />
      {pageLoading && (
        <View style={{ flex: 1 }}>
          <LoadingIndicator isLoading backDropColor="transparent" />
        </View>
      )}
      <FlatList
        data={[OtherPagesData]}
        keyExtractor={(item, index) => `${index}`}
        ListEmptyComponent={() => {
          return (
            <View>
              <ThemedText
                style={{
                  color: colors.text,
                  fontSize: RFValue(20),
                  fontFamily: "EBGaramond_600SemiBold",
                  marginVertical: 16,
                }}
              >
                No Data Found
              </ThemedText>
            </View>
          );
        }}
        renderItem={({ item }) => {
          return (
            <View>
              <ThemedText
                style={{
                  color: colors.text,
                  fontSize: RFValue(20),
                  fontFamily: "EBGaramond_600SemiBold",
                  marginVertical: 16,
                }}
              >
                {item?.sub_title}
              </ThemedText>
              <RenderHTML
                contentWidth={width}
                source={{ html: (item?.content as string) || "" }}
                tagsStyles={{
                  p: {
                    color: colors.text,
                    fontSize: RFValue(14),
                    margin: 0,
                  },
                  h1: { color: colors.text },
                  strong: { color: colors.text },
                }}
              />
            </View>
          );
        }}
        onEndReachedThreshold={0.5}
        contentContainerStyle={{
          paddingBottom: 16,
          gap: 16,
          paddingHorizontal: 16,
        }}
      />
    </View>
  );
}
