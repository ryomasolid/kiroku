import { useRoute } from "@react-navigation/native";
import { Audio, AVPlaybackStatus } from "expo-av";
import * as Haptics from "expo-haptics";
import React, { useEffect, useRef, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  ImageBackground,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

// ★★★ ここが修正点 (1) ★★★
// AdReward (Reward) の import type 文を削除
import {
  AdEventType,
  InterstitialAd,
  RewardedAd,
  RewardedAdEventType,
  TestIds,
} from "react-native-google-mobile-ads";
// ★★★ 修正点ここまで ★★★

import { audioAssets, imageAssets } from "../assets";
import { getStoryDataById } from "../stories";
import { GameScreenProps, Scene, StoryData } from "../types";

// 広告ID（テスト用）
const rewardedUnitId = __DEV__
  ? TestIds.REWARDED
  : Platform.OS === "ios"
  ? "YOUR_IOS_REWARDED_ID"
  : "YOUR_ANDROID_REWARDED_ID";
const interstitialUnitId = __DEV__
  ? TestIds.INTERSTITIAL
  : Platform.OS === "ios"
  ? "YOUR_IOS_INTERSTITIAL_ID"
  : "YOUR_ANDROID_INTERSTITIAL_ID";

// --- 広告インスタンス ---
const rewardedAd = RewardedAd.createForAdRequest(rewardedUnitId, {
  requestNonPersonalizedAdsOnly: true,
});
const interstitialAd = InterstitialAd.createForAdRequest(interstitialUnitId, {
  requestNonPersonalizedAdsOnly: true,
});

export default function GameScreen({ navigation }: GameScreenProps) {
  const route = useRoute<GameScreenProps["route"]>();
  const { storyId } = route.params;

  const [story, setStory] = useState<StoryData | null>(null);
  const [sceneId, setSceneId] = useState<string>("chapter1_start");
  const [currentScene, setCurrentScene] = useState<Scene | null>(null);
  const [showText, setShowText] = useState<string>("");

  const [isAdLoading, setIsAdLoading] = useState(false);
  const [nextSceneAfterAd, setNextSceneAfterAd] = useState<string | null>(null);

  const bgmSound = useRef<Audio.Sound | null>(null);
  const sfxSound = useRef<Audio.Sound | null>(null);

  // --- 広告のロードとリスナー設定 ---
  useEffect(() => {
    // --- リワード広告のリスナー ---
    const rewardedLoadedListener = rewardedAd.addAdEventListener(
      RewardedAdEventType.LOADED,
      () => {
        console.log("リワード広告: ロード完了");
        setIsAdLoading(false);
      }
    );

    const rewardedErrorListener = rewardedAd.addAdEventListener(
      AdEventType.ERROR,
      (error) => {
        console.log("リワード広告: ロード失敗", error);
        setIsAdLoading(false);
        if (nextSceneAfterAd) {
          Alert.alert(
            "エラー",
            "広告の読み込みに失敗しました。時間をおいて再度お試しください。"
          );
          setNextSceneAfterAd(null); // ペンディングをリセット
        }
      }
    );

    // ★★★ ここが修正点 (2) ★★★
    // 報酬を獲得した時のリスナー (引数から型定義を削除)
    const rewardedEarnedListener = rewardedAd.addAdEventListener(
      RewardedAdEventType.EARNED_REWARD,
      (reward) => {
        // ★★★ (reward: AdReward) -> (reward) に変更 ★★★
        // TypeScriptが 'reward' を { amount: number, type: string } と推論するはず
        console.log(`リワード広告: 報酬獲得 (${reward.amount} ${reward.type})`);
        if (nextSceneAfterAd) {
          // 報酬を獲得した場合のみ、次のシーンに進める
          proceedToNextScene(nextSceneAfterAd);
        }
      }
    );
    // ★★★ 修正点ここまで ★★★

    // 広告が閉じられた時のリスナー (AdEventType.CLOSED を使用)
    const rewardedClosedListener = rewardedAd.addAdEventListener(
      AdEventType.CLOSED,
      () => {
        console.log("リワード広告: 閉じられた");
        if (nextSceneAfterAd) {
          // nextSceneAfterAd がまだ設定されている ＝ EARNED_REWARD が発火しなかった
          console.log("報酬未獲得のまま広告が閉じられました。");
          Alert.alert(
            "確認",
            "次の章に進むには、広告の視聴を完了する必要があります。"
          );
          setNextSceneAfterAd(null); // ペンディングをリセット
        }
        // 次の広告をロードしておく (成功・失敗問わず)
        loadRewardedAd();
      }
    );

    // --- インタースティシャル広告のリスナー ---
    const interstitialLoadedListener = interstitialAd.addAdEventListener(
      AdEventType.LOADED,
      () => {
        console.log("インタースティシャル広告: ロード完了");
        setIsAdLoading(false);
      }
    );

    const interstitialErrorListener = interstitialAd.addAdEventListener(
      AdEventType.ERROR,
      (error) => {
        console.log("インタースティシャル広告: ロード失敗", error);
        setIsAdLoading(false);
        // エラー時は広告なしで進める
        if (nextSceneAfterAd) proceedToNextScene(nextSceneAfterAd);
      }
    );

    const interstitialClosedListener = interstitialAd.addAdEventListener(
      AdEventType.CLOSED,
      () => {
        console.log("インタースティシャル広告: 閉じられた");
        // 閉じたら（視聴完了問わず）次のシーンへ
        if (nextSceneAfterAd) proceedToNextScene(nextSceneAfterAd);
        loadInterstitialAd(); // 次の広告をロード
      }
    );

    // --- 初回ロード ---
    loadRewardedAd();
    loadInterstitialAd();

    // --- クリーンアップ ---
    return () => {
      rewardedLoadedListener();
      rewardedErrorListener();
      rewardedEarnedListener();
      rewardedClosedListener();
      interstitialLoadedListener();
      interstitialErrorListener();
      interstitialClosedListener();
    };
  }, [nextSceneAfterAd]);

  // --- 広告のロード関数 ---
  const loadRewardedAd = () => {
    if (!rewardedAd.loaded && !isAdLoading) {
      console.log("リワード広告: ロード開始");
      setIsAdLoading(true);
      rewardedAd.load();
    }
  };
  const loadInterstitialAd = () => {
    if (!interstitialAd.loaded && !isAdLoading) {
      console.log("インタースティシャル広告: ロード開始");
      setIsAdLoading(true);
      interstitialAd.load();
    }
  };

  // --- シナリオデータの初期ロード ---
  useEffect(() => {
    const data = getStoryDataById(storyId);
    if (data) {
      setStory(data);
      setSceneId("chapter1_start");
    } else {
      console.error("Story data not found!");
      navigation.goBack();
    }
    // アンマウント時に音声を解放
    return () => {
      bgmSound.current?.unloadAsync();
      sfxSound.current?.unloadAsync();
    };
  }, [storyId]);

  // --- シーン制御 ---
  useEffect(() => {
    if (!story) return;
    const scene = story[sceneId];
    if (!scene) {
      console.error("Scene not found:", sceneId);
      navigation.goBack();
      return;
    }

    setCurrentScene(scene);
    setShowText(scene.text); // TODO: タイプライターエフェクト

    // 音声・振動
    if (scene.bgmKey) playBgm(scene.bgmKey);
    else stopBgm();
    if (scene.sfxKey) playSfx(scene.sfxKey);
    if (scene.vibration) triggerHaptics(scene.vibration);
  }, [sceneId, story]);

  // --- 広告処理後に次のシーンに進む ---
  const proceedToNextScene = (targetSceneId: string) => {
    setNextSceneAfterAd(null); // リセット

    if (targetSceneId === "Home") {
      navigation.goBack(); // ホームに戻る
    } else {
      setSceneId(targetSceneId); // 次のシーンへ
    }
  };

  // --- 選択肢・画面タップ処理 ---
  const handleNext = (next: string) => {
    // 広告トリガーか判定 (例: 'triggerAd:rewarded:chapter2_A')
    if (next.startsWith("triggerAd:")) {
      const parts = next.split(":");
      const adType = parts[1];
      const actualNextScene = parts[2];

      setNextSceneAfterAd(actualNextScene); // 遷移先を保存

      if (adType === "rewarded") {
        if (rewardedAd.loaded) {
          rewardedAd.show();
        } else {
          // リワード広告がロードできていない場合 (視聴必須のため進めない)
          console.warn("Rewarded Ad not loaded.");
          Alert.alert(
            "読込中",
            "広告を読み込んでいます。もう一度お試しください。"
          );
          setNextSceneAfterAd(null); // ペンディングをリセット
          loadRewardedAd(); // 再ロードを試みる
        }
      } else if (adType === "interstitial") {
        if (interstitialAd.loaded) {
          interstitialAd.show();
        } else {
          // インタースティシャル広告がロードできていない場合 (スキップ可)
          console.warn("Interstitial Ad not loaded. Skipping.");
          proceedToNextScene(actualNextScene); // 広告なしで進む
        }
      }
    } else {
      // 通常のシーン遷移
      setSceneId(next);
    }
  };

  // 画面タップ（選択肢がない場合）
  const handlePressScreen = () => {
    if (currentScene?.choices) return; // 選択肢表示中は無効
    if (currentScene?.nextScene) {
      handleNext(currentScene.nextScene);
    }
  };

  // --- ヘルパー関数 (音声・振動) ---
  const playBgm = async (key: string) => {
    if (!audioAssets[storyId] || !audioAssets[storyId][key]) {
      console.warn(`BGM asset not found: ${storyId}/${key}`);
      return;
    }
    if (bgmSound.current) {
      await bgmSound.current.stopAsync();
      await bgmSound.current.unloadAsync();
    }
    try {
      const { sound } = await Audio.Sound.createAsync(
        audioAssets[storyId][key],
        { isLooping: true, volume: 0.5 }
      );
      bgmSound.current = sound;
      await sound.playAsync();
    } catch (e) {
      console.error("BGM play error:", e);
    }
  };

  const stopBgm = async () => {
    if (bgmSound.current) {
      await bgmSound.current.stopAsync();
      await bgmSound.current.unloadAsync();
      bgmSound.current = null;
    }
  };

  const playSfx = async (key: string) => {
    if (!audioAssets[storyId] || !audioAssets[storyId][key]) {
      console.warn(`SFX asset not found: ${storyId}/${key}`);
      return;
    }
    try {
      const { sound } = await Audio.Sound.createAsync(
        audioAssets[storyId][key]
      );
      await sound.playAsync();
      sound.setOnPlaybackStatusUpdate((status: AVPlaybackStatus) => {
        if (status.isLoaded && status.didJustFinish) {
          sound.unloadAsync();
        }
      });
    } catch (e) {
      console.error("SFX play error:", e);
    }
  };

  const triggerHaptics = (type: "light" | "medium" | "heavy") => {
    const styleMap = {
      light: Haptics.ImpactFeedbackStyle.Light,
      medium: Haptics.ImpactFeedbackStyle.Medium,
      heavy: Haptics.ImpactFeedbackStyle.Heavy,
    };
    Haptics.impactAsync(styleMap[type]);
  };

  // --- レンダリング ---
  if (!currentScene) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#fff" />
      </View>
    );
  }

  const bgImageSource = currentScene.bgImageKey
    ? imageAssets[storyId][currentScene.bgImageKey]
    : undefined;

  return (
    <ImageBackground
      source={bgImageSource}
      style={styles.container}
      resizeMode="cover"
    >
      <TouchableOpacity
        style={styles.flexContainer}
        onPress={handlePressScreen}
        activeOpacity={1}
      >
        {/* テキストボックス */}
        <View style={styles.textBox}>
          <ScrollView>
            <Text style={styles.text}>{showText}</Text>
          </ScrollView>
        </View>

        {/* 選択肢ボックス */}
        {currentScene.choices && (
          <View style={styles.choiceBox}>
            {currentScene.choices.map((choice) => (
              <TouchableOpacity
                key={choice.text}
                style={styles.choiceButton}
                onPress={() => handleNext(choice.nextScene)}
              >
                <Text style={styles.choiceText}>{choice.text}</Text>
              </TouchableOpacity>
            ))}
          </View>
        )}
      </TouchableOpacity>

      {/* 広告ロード中のインジケータ (任意) */}
      {isAdLoading && nextSceneAfterAd && (
        <View style={styles.adLoadingOverlay}>
          <ActivityIndicator size="large" color="#fff" />
          <Text style={styles.adLoadingText}>読み込み中...</Text>
        </View>
      )}
    </ImageBackground>
  );
}

// --- スタイル ---
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000",
  },
  loadingContainer: {
    flex: 1,
    backgroundColor: "#000",
    justifyContent: "center",
    alignItems: "center",
  },
  flexContainer: {
    flex: 1,
    justifyContent: "flex-end",
  },
  textBox: {
    minHeight: 150,
    maxHeight: 250,
    backgroundColor: "rgba(0, 0, 0, 0.75)",
    padding: 20,
    borderTopWidth: 2,
    borderColor: "#333",
    marginHorizontal: 5,
    marginBottom: 5,
  },
  text: {
    color: "#fff",
    fontSize: 17,
    lineHeight: 26,
    fontFamily: Platform.OS === "ios" ? "Hiragino Mincho ProN" : "serif",
  },
  choiceBox: {
    backgroundColor: "rgba(0, 0, 0, 0.9)",
    paddingTop: 10,
    borderTopWidth: 1,
    borderColor: "#555",
    paddingBottom: Platform.OS === "ios" ? 20 : 10,
  },
  choiceButton: {
    paddingVertical: 18,
    alignItems: "center",
    borderBottomWidth: 1,
    borderBottomColor: "#222",
  },
  choiceText: {
    color: "white",
    fontSize: 18,
    fontWeight: "bold",
  },
  adLoadingOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.8)",
    justifyContent: "center",
    alignItems: "center",
  },
  adLoadingText: {
    color: "white",
    fontSize: 16,
    marginTop: 10,
  },
});
