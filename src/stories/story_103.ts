import { StoryData } from "../types";

export const storyData: StoryData = {
  // --- 第1章: 異変 ---
  chapter1_start: {
    text: "今日からここが新しい住処、「メゾン小鳩」103号室。\n荷解きで疲れた。",
    bgImageKey: "room_messy",
    bgmKey: "ambient",
    nextScene: "chapter1_2",
  },
  chapter1_2: {
    text: "...？\n壁から音がする。隣の104号室からだ。",
    sfxKey: "knock_once",
    nextScene: "chapter1_3",
  },
  chapter1_3: {
    text: "時刻は深夜2時。非常識な隣人だ。",
    choices: [
      { text: "壁を叩き返す", nextScene: "triggerAd:rewarded:chapter2_A" },
      { text: "無視して寝る", nextScene: "triggerAd:rewarded:chapter2_B" },
      { text: "廊下を覗く", nextScene: "triggerAd:rewarded:chapter2_C" },
    ],
  },

  // --- 第2章: 調査 (リワード広告後) ---
  chapter2_A: {
    text: "壁を「ドン！」と強く叩き返した。\n...「ドン！ドン！ドン！」狂ったような連打音が返ってきた。",
    sfxKey: "knock_loud",
    vibration: "heavy",
    nextScene: "chapter2_common_morning",
  },
  chapter2_B: {
    text: "無視して寝ることにした。\n...翌朝。ひどい寝不足だ。",
    nextScene: "chapter2_common_morning",
  },
  chapter2_C: {
    text: "ドアスコープを覗く。...誰もいない。\n（背筋が凍るような気がした）",
    bgImageKey: "door_scope",
    sfxKey: "heartbeat",
    nextScene: "chapter2_common_morning",
  },
  chapter2_common_morning: {
    text: "翌日、大家に聞くと「104号室は空室ですよ」と笑われた。\n201号室の老婆には「103号室は“出る”からやめとけと…」と囁かれた。",
    nextScene: "chapter2_night",
  },
  chapter2_night: {
    text: "その夜。スマホが震えた。\n[差出人不明]:「うるさい」",
    vibration: "light",
    nextScene: "chapter3_start",
  },

  // --- 第3章: 侵食 ---
  chapter3_start: {
    text: "部屋に戻ると、クローゼットが半開きになっている。閉めたはずなのに...",
    choices: [
      { text: "クローゼットを開ける", nextScene: "chapter3_diary_find" },
      { text: "今はやめておく", nextScene: "chapter3_ignore" }, // (分岐シナリオ)
    ],
  },
  chapter3_diary_find: {
    text: "クローゼットの奥に、古い日記帳が落ちていた。",
    choices: [
      {
        text: "日記を読む",
        nextScene: "triggerAd:interstitial:chapter3_diary_read",
      },
    ],
  },
  chapter3_diary_read: {
    // インタースティシャル広告後
    text: '『壁の音が止まらない。誰かが見ている。104号室の"あの人"が...』',
    bgImageKey: "diary_page",
    nextScene: "chapter3_shock",
  },
  chapter3_shock: {
    text: "日記を読んでいると、背後で「ガタン！」と大きな物音がした。",
    sfxKey: "crash",
    vibration: "heavy",
    nextScene: "chapter4_start",
  },

  // --- 第4章: 接触 ---
  chapter4_start: {
    text: "棚からアルバムが落ちていた。中には...顔が黒く塗りつぶされた女の写真。",
    nextScene: "chapter4_decision",
  },
  chapter4_decision: {
    text: "俺は104号室のドアを直接確かめに行った。",
    bgImageKey: "door_scope",
    sfxKey: "heartbeat",
    nextScene: "chapter4_scope",
  },
  chapter4_scope: {
    text: "ドアスコープを覗く。\n...女が立っている。真っ赤な目で、こちらを覗き返してきた。",
    bgImageKey: "jumpscare_eye",
    sfxKey: "scream",
    vibration: "heavy",
    nextScene: "chapter4_rattle",
  },
  chapter4_rattle: {
    text: "悲鳴を上げて後ずさると、ドアノブが「ガチャガチャガチャ！」と激しく回された！\n...そこで意識が途切れた。",
    sfxKey: "door_rattle",
    vibration: "heavy",
    nextScene: "chapter5_start",
  },

  // --- 第5章: 真相 ---
  chapter5_start: {
    text: "...目が覚めた。部屋が...古い？ ここは...過去？",
    bgImageKey: "room_old",
    bgmKey: "ambient_creepy", // (不気味なBGM)
    nextScene: "chapter5_ghost",
  },
  chapter5_ghost: {
    text: "目の前に、血まみれの女(A)が立っている。\n「あなたも、私を裏切るの？」",
    bgImageKey: "ghost",
    choices: [
      { text: "「私は違う」", nextScene: "ending_bad_deny" },
      { text: "「辛かったね」", nextScene: "ending_true" },
    ],
  },

  // --- エンディング ---
  ending_bad_deny: {
    text: "女は狂ったように叫んだ。「ウソツキ！」\n目の前が真っ暗になった。",
    sfxKey: "scream",
    nextScene: "triggerAd:interstitial:Home", // ホームに戻る(広告経由)
  },
  ending_true: {
    text: "女の表情が和らぎ、霧のように消えていった。\n...朝だ。長い夜が明けた。",
    bgmKey: "ending_theme", // (エンディングBGM)
    nextScene: "triggerAd:interstitial:Home", // ホームに戻る(広告経由)
  },
};
