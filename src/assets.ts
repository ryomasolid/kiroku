import { AudioAssetCollection, ImageAssetCollection } from "./types";

// 共通アセット
const commonAssets = {
  images: {
    main_home_bg: require("../assets/images/common/main_home_bg.png"), // メインホーム背景
  },
  audio: {},
};

// 1作目: 103号室のアセット
const assets_103 = {
  images: {
    thumb_103: require("../assets/images/103/thumb_103.png"), // 作品一覧用サムネイル
    room_messy: require("../assets/images/103/room_messy.png"),
    door_scope: require("../assets/images/103/door_scope.png"),
    diary_page: require("../assets/images/103/diary_page.png"),
    jumpscare_eye: require("../assets/images/103/jumpscare_eye.png"),
    room_old: require("../assets/images/103/room_old.png"),
    ghost: require("../assets/images/103/ghost.png"),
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

// 2作目: school のアセット
const assets_school = {
  images: {
    thumb_school: require('../assets/images/school/school_gate.png'), // 作品一覧用サムネイル
    school_gate: require('../assets/images/school/school_gate.png'), // 夕暮れの校門
    school_corridor: require('../assets/images/school/school_corridor.png'), // 廊下
    music_room: require('../assets/images/school/music_room.png'), // 音楽室
    school_toilet: require('../assets/images/school/school_toilet.png'), // トイレ
    mirror_reflection: require('../assets/images/school/mirror_reflection.png'), // 鏡のアップ
    diary_page: require('../assets/images/school/diary_page.png'), // 生徒手帳（103と共通でも可）
    teacher_photo: require('../assets/images/school/teacher_photo.png'), // 集合写真
    ghost_girl: require('../assets/images/school/ghost_girl.png'), // 少女の霊
  },
  audio: {
    // school_ambient: require('../assets/audio/school/school_ambient.mp3'), // 環境音
    // door_rattle: require('../assets/audio/school/door_rattle.mp3'), // ドアノブ（103と共通でも可）
    // door_bang_once: require('../assets/audio/school/door_bang_once.mp3'), // 鈍い音
    // piano_single_note: require('../assets/audio/school/piano_single_note.mp3'), // ピアノ単音
    // piano_crash_laugh: require('../assets/audio/school/piano_crash_laugh.mp3'), // ピアノ連打と笑い声
    // whisper: require('../assets/audio/school/whisper.mp3'), // 囁き声
    // piano_elise_distorted: require('../assets/audio/school/piano_elise_distorted.mp3'), // 歪んだエリーゼ
    // door_bang_heavy: require('../assets/audio/school/door_bang_heavy.mp3'), // 激しいノック
    // footsteps_slow: require('../assets/audio/school/footsteps_slow.mp3'), // 足音
    // piano_elise_sad: require('../assets/audio/school/piano_elise_sad.mp3'), // 悲しいエリーゼ
    // scream: require('../assets/audio/school/scream.mp3'), // 叫び声（103と共通でも可）
    // ending_bad: require('../assets/audio/school/ending_bad.mp3'), // バッドエンドBGM
    // ending_true: require('../assets/audio/school/ending_true.mp3'), // トゥルーエンドBGM
  },
};

// 3作目: tunnel のアセット
const assets_tunnel = {
  images: {
    thumb_tunnel: require('../assets/images/tunnel/thumb_tunnel.png'), // 作品一覧用サムネイル
    tunnel_entrance: require('../assets/images/tunnel/tunnel_entrance.png'), // トンネル入口
    tunnel_dark: require('../assets/images/tunnel/tunnel_dark.png'), // 暗いトンネル内部
    omamori_mud: require('../assets/images/tunnel/omamori_mud.png'), // 泥だらけのお守り
    flood_flashback: require('../assets/images/tunnel/flood_flashback.png'), // 鉄砲水のイメージ
    tunnel_exit_morning: require('../assets/images/tunnel/tunnel_exit_morning.png'), // 朝のトンネル出口
  },
  audio: {
    // tunnel_ambient: require('../assets/audio/tunnel/tunnel_ambient.mp3'), // 環境音
    // radio_noise: require('../assets/audio/tunnel/radio_noise.mp3'), // ラジオノイズ
    // engine_stall: require('../assets/audio/tunnel/engine_stall.mp3'), // エンジン停止
    // light_off: require('../assets/audio/tunnel/light_off.mp3'), // 電気の消える音
    // water_drip: require('../assets/audio/tunnel/water_drip.mp3'), // 水滴
    // water_splash_slow: require('../assets/audio/tunnel/water_splash_slow.mp3'), // 遅い水音
    // water_splash_normal: require('../assets/audio/tunnel/water_splash_normal.mp3'), // 普通の水音
    // whisper_kaeshite: require('../assets/audio/tunnel/whisper_kaeshite.mp3'), // 「かえして」
    // water_flood: require('../assets/audio/tunnel/water_flood.mp3'), // 鉄砲水
    // scream_kaeshite: require('../assets/audio/tunnel/scream_kaeshite.mp3'), // 「かえして！」叫び
    // water_splash_fast: require('../assets/audio/tunnel/water_splash_fast.mp3'), // 速い水音
    // whisper_mitsuketa: require('../assets/audio/tunnel/whisper_mitsuketa.mp3'), // 「みつけた」
    // scream_male: require('../assets/audio/tunnel/scream_male.mp3'), // 男性の悲鳴
    // ending_true: require('../assets/audio/tunnel/ending_true.mp3'), // (schoolと共通でも可)
  },
};

// 全アセットを統合
export const imageAssets: ImageAssetCollection = {
  common: commonAssets.images,
  "103": assets_103.images,
  'school': assets_school.images,
  'tunnel': assets_tunnel.images,
};

export const audioAssets: AudioAssetCollection = {
  common: commonAssets.audio,
  'school': assets_school.audio,
  'tunnel': assets_tunnel.audio,
};
