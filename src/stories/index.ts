import { StoryData, StoryManifest } from "../types";
import { storyData as story_103 } from "./story_103"; // 103号室のシナリオ
import { storyData as story_school } from "./story_school"; // ★★★ 2作目をインポート ★★★

// メインホーム画面に表示する作品一覧
export const storyManifests: StoryManifest[] = [
  {
    id: "103",
    title: "アパートメント103号室",
    description: "壁から聞こえる奇妙な音。空室のはずの隣室には...",
    thumbnailKey: "thumb_103", // assets.tsで定義したキー
  },
  {
    id: "school",
    title: "黄昏の旧校舎",
    description: "肝試しで忍び込んだ旧校舎。七不思議は、ただの噂ではなかった。",
    thumbnailKey: "thumb_school", // assets.tsで定義したキー
  },
];

// IDを指定して対応するシナリオデータを返す関数
export const getStoryDataById = (id: string): StoryData | null => {
  switch (id) {
    case "103":
      return story_103;
    case "school":
      return story_school;
    default:
      return null;
  }
};
