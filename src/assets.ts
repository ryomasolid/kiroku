import { AudioAssetCollection, ImageAssetCollection } from "./types";

// 共通アセット
const commonAssets = {
  images: {
    main_home_bg: require("../assets/images/common/main_home_bg.jpg"), // メインホーム背景
  },
  audio: {},
};

// 1作目: 103号室のアセット
const assets_103 = {
  images: {
    thumb_103: require("../assets/images/103/thumb_103.jpg"), // 作品一覧用サムネイル
    room_messy: require("../assets/images/103/room_messy.jpg"),
    door_scope: require("../assets/images/103/door_scope.jpg"),
    diary_page: require("../assets/images/103/diary_page.jpg"),
    jumpscare_eye: require("../assets/images/103/jumpscare_eye.jpg"),
    room_old: require("../assets/images/103/room_old.jpg"),
    ghost: require("../assets/images/103/ghost.jpg"),
  },
  audio: {
    ambient: require("../assets/audio/103/ambient.mp3"),
    knock_once: require("../assets/audio/103/knock_once.mp3"),
    knock_loud: require("../assets/audio/103/knock_loud.mp3"),
    heartbeat: require("../assets/audio/103/heartbeat.mp3"),
    door_rattle: require("../assets/audio/103/door_rattle.mp3"),
    scream: require("../assets/audio/103/scream.mp3"),
    crash: require("../assets/audio/103/crash.mp3"),
  },
};

// 2作目 (例)
// const assets_XXX = { ... };

// 全アセットを統合
export const imageAssets: ImageAssetCollection = {
  common: commonAssets.images,
  "103": assets_103.images,
  // 'XXX': assets_XXX.images, // 2作目以降はここに追加
};

export const audioAssets: AudioAssetCollection = {
  common: commonAssets.audio,
  "103": assets_103.audio,
  // 'XXX': assets_XXX.audio,
};
