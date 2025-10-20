import { StoryData, StoryManifest } from "../types";
import { storyData as story_103 } from "./story_103"; // 103号室のシナリオをインポート
// import { storyData as story_XXX } from './story_XXX'; // 2作目以降

// メインホーム画面に表示する作品一覧
export const storyManifests: StoryManifest[] = [
  {
    id: "103",
    title: "アパートメント103号室",
    description: "壁から聞こえる奇妙な音。空室のはずの隣室には...",
    thumbnailKey: "thumb_103", // assets.tsで定義したキー
  },
  // {
  //   id: 'XXX',
  //   title: '次回作タイトル',
  //   description: '次回作あらすじ',
  //   thumbnailKey: 'thumb_XXX',
  // },
];

// IDを指定して対応するシナリオデータを返す関数
export const getStoryDataById = (id: string): StoryData | null => {
  switch (id) {
    case "103":
      return story_103;
    // case 'XXX':
    //   return story_XXX;
    default:
      return null;
  }
};
