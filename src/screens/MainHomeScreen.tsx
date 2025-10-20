import React from "react";
import {
  Image,
  ImageBackground,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
// import {
//   BannerAd,
//   BannerAdSize,
//   TestIds,
// } from "react-native-google-mobile-ads";
import { imageAssets } from "../assets"; // アセットをインポート
import { storyManifests } from "../stories"; // 作品一覧をインポート
import { MainHomeScreenProps, StoryManifest } from "../types";

// const bannerUnitId = __DEV__
//   ? TestIds.BANNER
//   : Platform.OS === "ios"
//   ? "YOUR_IOS_BANNER_ID"
//   : "YOUR_ANDROID_BANNER_ID";

export default function MainHomeScreen({ navigation }: MainHomeScreenProps) {
  const handlePlay = (storyId: string) => {
    navigation.navigate("Game", { storyId: storyId }); // GameScreenにIDを渡す
  };

  return (
    <ImageBackground
      source={imageAssets.common.main_home_bg} // 共通の背景
      style={styles.container}
    >
      <Text style={styles.mainTitle}>忌録 (きろく)</Text>

      <ScrollView style={styles.scrollContainer}>
        {storyManifests.map((story: StoryManifest) => (
          <TouchableOpacity
            key={story.id}
            style={styles.storyCard}
            onPress={() => handlePlay(story.id)}
          >
            <Image
              source={imageAssets[story.id][story.thumbnailKey]}
              style={styles.thumbnail}
            />
            <View style={styles.storyInfo}>
              <Text style={styles.storyTitle}>{story.title}</Text>
              <Text style={styles.storyDesc}>{story.description}</Text>
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* バナー広告 */}
      <View style={styles.bannerContainer}>
        {/* <BannerAd
          unitId={bannerUnitId}
          size={BannerAdSize.ANCHORED_ADAPTIVE_BANNER}
        /> */}
      </View>
    </ImageBackground>
  );
}

// スタイル
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#000" },
  mainTitle: {
    fontSize: 34,
    color: "#fff",
    fontWeight: "bold",
    textAlign: "center",
    marginTop: 60,
    marginBottom: 20,
    textShadowColor: "red",
    textShadowRadius: 10,
  },
  scrollContainer: {
    flex: 1,
  },
  storyCard: {
    backgroundColor: "rgba(0, 0, 0, 0.7)",
    marginHorizontal: 15,
    marginBottom: 15,
    borderRadius: 8,
    overflow: "hidden",
    flexDirection: "row",
    borderWidth: 1,
    borderColor: "#333",
  },
  thumbnail: {
    width: 100,
    height: 100,
  },
  storyInfo: {
    flex: 1,
    padding: 10,
  },
  storyTitle: {
    color: "white",
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 5,
  },
  storyDesc: {
    color: "#ccc",
    fontSize: 14,
  },
  bannerContainer: {
    width: "100%",
    alignItems: "center",
    paddingBottom: Platform.OS === "ios" ? 10 : 0, // セーフエリア考慮
  },
});
