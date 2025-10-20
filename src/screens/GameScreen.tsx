import React, { useState, useEffect, useRef } from 'react';
import {
  View, Text, TouchableOpacity, StyleSheet,
  ImageBackground, ScrollView, Platform, ActivityIndicator, Alert,
  Image // Image をインポート
} from 'react-native';
import { useRoute } from '@react-navigation/native';
import { Audio, AVPlaybackStatus } from 'expo-av';
import * as Haptics from 'expo-haptics';

// --- (広告関連のコメントアウトはそのまま) ---
/*
import { 
  RewardedAd, RewardedAdEventType, TestIds, 
  InterstitialAd, AdEventType 
} from 'react-native-google-mobile-ads';
import type { AdReward } from 'react-native-google-mobile-ads'; 
*/

import { GameScreenProps, Scene, StoryData } from '../types';
import { getStoryDataById } from '../stories';
import { imageAssets, audioAssets } from '../assets';

// ... (広告インスタンスはコメントアウト) ...


export default function GameScreen({ navigation }: GameScreenProps) {

  const route = useRoute<GameScreenProps['route']>();
  const { storyId } = route.params;

  const [story, setStory] = useState<StoryData | null>(null);
  const [sceneId, setSceneId] = useState<string>('chapter1_start');
  const [currentScene, setCurrentScene] = useState<Scene | null>(null);
  const [showText, setShowText] = useState<string>('');

  // const [isAdLoading, setIsAdLoading] = useState(false); // コメントアウト
  // const [nextSceneAfterAd, setNextSceneAfterAd] = useState<string | null>(null); // コメントアウト

  const bgmSound = useRef<Audio.Sound | null>(null);

  // 同期処理のための state と ref
  const [isSceneLoading, setIsSceneLoading] = useState(false);
  // ロードしたSEを ref で保持
  const loadedSfxRef = useRef<Audio.Sound | null>(null);

  // --- (広告関連の useEffect, 関数はコメントアウト) ---

  // --- シナリオデータの初期ロード ---
  useEffect(() => {
    const data = getStoryDataById(storyId);
    if (data) {
      setStory(data);
      setSceneId('chapter1_start');
    } else {
      console.error('Story data not found!');
      navigation.goBack();
    }
    return () => {
      bgmSound.current?.unloadAsync();
    };
  }, [storyId]);


  // --- シーン制御 (Promise.all で同期) ---
  useEffect(() => {
    if (!story) return;
    const scene = story[sceneId];
    if (!scene) {
      console.error('Scene not found:', sceneId);
      navigation.goBack();
      return;
    }

    // (1) ロード開始
    console.log(`シーン [${sceneId}] ロード開始`);
    setIsSceneLoading(true);

    // (2) リセット
    setShowText('');
    loadedSfxRef.current = null;

    // (3) 画像セット (ImageBackground の source が更新される)
    setCurrentScene(scene);

    // (4) BGMセット
    if (scene.bgmKey) playBgm(scene.bgmKey);
    else stopBgm();

    // (5) SEの非同期ロード
    const loadSfx = (): Promise<void> => {
      return new Promise(async (resolve) => {
        try {
          if (!scene.sfxKey) {
            console.log('SEなし');
          } else if (!audioAssets[storyId] || !audioAssets[storyId][scene.sfxKey]) {
            console.warn(`SFX asset not found: ${storyId}/${scene.sfxKey}`);
          } else {
            const { sound } = await Audio.Sound.createAsync(
              audioAssets[storyId][scene.sfxKey]
            );
            loadedSfxRef.current = sound;
            console.log('SEロード完了');
          }
        } catch (e) {
          console.error('SEロード失敗:', e);
        } finally {
          resolve(); // 成功・失敗・SEなし問わず完了
        }
      });
    };

    // (6) 画像の非同期プリフェッチ（キャッシュへの読み込み）
    const loadImage = (): Promise<void> => {
      return new Promise(async (resolve) => {
        if (!scene.bgImageKey) {
          console.log('画像なし');
          resolve(); // 画像なしは即完了
          return;
        }

        try {
          const imageSource = imageAssets[storyId][scene.bgImageKey];
          const source = Image.resolveAssetSource(imageSource);

          if (source && source.uri && !source.uri.startsWith('file://')) {
            await Image.prefetch(source.uri);
            console.log('画像プリフェッチ完了 (Remote)');
          } else {
            console.log('画像あり (Local Asset)');
          }
        } catch (e) {
          console.error('画像プリフェッチ失敗:', e);
        } finally {
          resolve(); // 成功・失敗問わず完了
        }
      });
    };

    // (7) SEと画像の両方のロードを待つ
    const loadAssets = async () => {
      await Promise.all([
        loadSfx(),
        loadImage()
      ]);

      // (8) 両方完了したら、シーンを再生
      console.log(`★★★ シーン [${sceneId}] 再生 ★★★`);
      const sound = loadedSfxRef.current;

      // 同時に実行
      if (sound) {
        sound.playAsync();
        sound.setOnPlaybackStatusUpdate((status: AVPlaybackStatus) => {
          if (status.isLoaded && status.didJustFinish) {
            sound.unloadAsync();
          }
        });
      }
      setShowText(scene.text);
      if (scene.vibration) {
        triggerHaptics(scene.vibration);
      }

      // ロード完了
      setIsSceneLoading(false);
      loadedSfxRef.current = null;
    };

    loadAssets();

  }, [sceneId, story]);

  // --- 広告処理後に次のシーンに進む (単純化) ---
  const proceedToNextScene = (targetSceneId: string) => {
    if (targetSceneId === 'Home') {
      navigation.goBack();
    } else {
      setSceneId(targetSceneId);
    }
  };

  // --- 選択肢・画面タップ処理 (広告ロジックを削除) ---
  const handleNext = (next: string) => {
    if (isSceneLoading) return; // ロード中はタップ無効

    if (next.startsWith('triggerAd:')) {
      const parts = next.split(':');
      const actualNextScene = parts[2];
      console.log(`広告トリガー [${actualNextScene}] (Expo Goのためスキップ)`);
      proceedToNextScene(actualNextScene);
    } else {
      setSceneId(next);
    }
  };

  // 画面タップ（選択肢がない場合）
  const handlePressScreen = () => {
    if (isSceneLoading || currentScene?.choices) return; // ロード中・選択肢表示中は無効
    if (currentScene?.nextScene) {
      handleNext(currentScene.nextScene);
    }
  };

  // --- ヘルパー関数 (BGM, 振動) ---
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
    } catch (e) { console.error('BGM play error:', e); }
  };

  const stopBgm = async () => {
    if (bgmSound.current) {
      await bgmSound.current.stopAsync();
      await bgmSound.current.unloadAsync();
      bgmSound.current = null;
    }
  };

  const triggerHaptics = (type: 'light' | 'medium' | 'heavy') => {
    const styleMap = {
      'light': Haptics.ImpactFeedbackStyle.Light,
      'medium': Haptics.ImpactFeedbackStyle.Medium,
      'heavy': Haptics.ImpactFeedbackStyle.Heavy,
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
      key={sceneId}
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
          <ScrollView contentContainerStyle={styles.textBoxContent}>
            {!isSceneLoading && <Text style={styles.text}>{showText}</Text>}
            {isSceneLoading && <ActivityIndicator size="small" color="#fff" />}
          </ScrollView>
        </View>

        {/* 選択肢ボックス (ロード完了時のみ表示) */}
        {!isSceneLoading && currentScene.choices && (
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

      {/* (広告オーバーレイはコメントアウト) */}
    </ImageBackground>
  );
}

// --- スタイル ---
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000'
  },
  loadingContainer: {
    flex: 1,
    backgroundColor: '#000',
    justifyContent: 'center',
    alignItems: 'center',
  },
  // ★★★ ここが修正点 ★★★
  flexContainer: {
    flex: 1,
    justifyContent: 'flex-end',
    // 画面下部から少し浮かせるための padding を追加
    // この数値を大きくすると、テキストと選択肢がより上に移動します
    paddingBottom: 40,
  },
  // ★★★ 修正ここまで ★★★
  textBox: {
    minHeight: 150,
    maxHeight: 250,
    backgroundColor: 'rgba(0, 0, 0, 0.75)',
    padding: 20,
    borderTopWidth: 2,
    borderColor: '#333',
    marginHorizontal: 5,
    marginBottom: 5,
  },
  textBoxContent: {
    flexGrow: 1,
    justifyContent: 'center',
  },
  text: {
    color: '#fff',
    fontSize: 17,
    lineHeight: 26,
    fontFamily: Platform.OS === 'ios' ? 'Hiragino Mincho ProN' : 'serif'
  },
  choiceBox: {
    backgroundColor: 'rgba(0, 0, 0, 0.9)',
    paddingTop: 10,
    borderTopWidth: 1,
    borderColor: '#555',
    // 選択肢ボックスの下にも少し余白を持たせる（paddingBottomと競合しないよう注意）
    // paddingBottom: Platform.OS === 'ios' ? 20 : 10, // flexContainerのpaddingBottomと役割が被るので削除してもOK
  },
  choiceButton: {
    paddingVertical: 18,
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#222'
  },
  choiceText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold'
  },
  adLoadingOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.8)',
    justifyContent: 'center',
    alignItems: 'center'
  },
  adLoadingText: {
    color: 'white',
    fontSize: 16,
    marginTop: 10,
  },
});