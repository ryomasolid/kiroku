import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { ImageSourcePropType } from "react-native";

// 1. Navigationの型
export type RootStackParamList = {
  MainHome: undefined; // 作品選択ホーム画面
  Game: { storyId: string }; // プレイする作品IDを渡す
};

export type MainHomeScreenProps = NativeStackScreenProps<
  RootStackParamList,
  "MainHome"
>;
export type GameScreenProps = NativeStackScreenProps<
  RootStackParamList,
  "Game"
>;

// 2. シナリオデータの型 (前回と同じ)
export interface Choice {
  text: string;
  nextScene: string;
}
export interface Scene {
  text: string;
  bgImageKey?: string;
  bgmKey?: string;
  sfxKey?: string;
  vibration?: "light" | "medium" | "heavy";
  nextScene?: string;
  choices?: Choice[];
}
export type StoryData = {
  [sceneId: string]: Scene;
};

// 3. 作品情報（マニフェスト）の型 (新規)
// メインホーム画面で一覧表示するために使用
export interface StoryManifest {
  id: string; // '103', 'school_mystery' など
  title: string;
  description: string;
  thumbnailKey: string; // アセットキー
}

// 4. アセットの型
export type ImageAssets = { [key: string]: ImageSourcePropType };
export type AudioAssets = { [key: string]: any };

// 作品IDでアセットをグルーピングする型 (新規)
export type ImageAssetCollection = { [storyId: string]: ImageAssets };
export type AudioAssetCollection = { [storyId: string]: AudioAssets };
