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
    // (103号室のエンディングBGMなど、必要に応じて追加)
  },
};

// ★★★ ここから追加 ★★★
// 2作目: school のアセット
const assets_school = {
  images: {
    thumb_school: require("../assets/images/school/thumb_school.jpg"), // 作品一覧用サムネイル
    school_gate: require("../assets/images/school/school_gate.jpg"), // 夕暮れの校門
    school_corridor: require("../assets/images/school/school_corridor.jpg"), // 廊下
    music_room: require("../assets/images/school/music_room.jpg"), // 音楽室
    school_toilet: require("../assets/images/school/school_toilet.jpg"), // トイレ
    mirror_reflection: require("../assets/images/school/mirror_reflection.jpg"), // 鏡のアップ
    diary_page: require("../assets/images/school/diary_page.jpg"), // 生徒手帳（103と共通でも可）
    teacher_photo: require("../assets/images/school/teacher_photo.jpg"), // 集合写真
    ghost_girl: require("../assets/images/school/ghost_girl.jpg"), // 少女の霊
  },
  audio: {
    school_ambient: require("../assets/audio/school/school_ambient.mp3"), // 環境音
    door_rattle: require("../assets/audio/school/door_rattle.mp3"), // ドアノブ（103と共通でも可）
    door_bang_once: require("../assets/audio/school/door_bang_once.mp3"), // 鈍い音
    piano_single_note: require("../assets/audio/school/piano_single_note.mp3"), // ピアノ単音
    piano_crash_laugh: require("../assets/audio/school/piano_crash_laugh.mp3"), // ピアノ連打と笑い声
    whisper: require("../assets/audio/school/whisper.mp3"), // 囁き声
    piano_elise_distorted: require("../assets/audio/school/piano_elise_distorted.mp3"), // 歪んだエリーゼ
    door_bang_heavy: require("../assets/audio/school/door_bang_heavy.mp3"), // 激しいノック
    footsteps_slow: require("../assets/audio/school/footsteps_slow.mp3"), // 足音
    piano_elise_sad: require("../assets/audio/school/piano_elise_sad.mp3"), // 悲しいエリーゼ
    scream: require("../assets/audio/school/scream.mp3"), // 叫び声（103と共通でも可）
    ending_bad: require("../assets/audio/school/ending_bad.mp3"), // バッドエンドBGM
    ending_true: require("../assets/audio/school/ending_true.mp3"), // トゥルーエンドBGM
  },
};

// 全アセットを統合
export const imageAssets: ImageAssetCollection = {
  common: commonAssets.images,
  "103": assets_103.images,
  school: assets_school.images,
};

export const audioAssets: AudioAssetCollection = {
  common: commonAssets.audio,
  "103": assets_103.audio,
  school: assets_school.audio,
};
