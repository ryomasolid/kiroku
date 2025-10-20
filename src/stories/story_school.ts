import { StoryData } from '../types';

// 作品ID: school
export const storyData: StoryData = {
  // --- 第1章: 忍び込み ---
  'chapter1_start': {
    text: '夕暮れ。俺はアキとユウの2人と、取り壊しが決まった旧校舎の前に立っていた。\n「本当にやるの？ やめようよ…」ユウが弱音を吐く。',
    bgImageKey: 'school_gate', // 夕暮れの校門
    bgmKey: 'school_ambient', // 不気味な環境音
    nextScene: 'chapter1_2',
  },
  'chapter1_2': {
    text: '「今更ビビってんのか？ 行くぞ」\nアキが錆びたフェンスの隙間を指差す。俺たちはそこから中へ忍び込んだ。',
    nextScene: 'chapter1_3',
  },
  'chapter1_3': {
    text: '最初の七不思議は「開かずの理科室」だ。\nカビ臭い廊下を進み、その扉の前に立つ。',
    bgImageKey: 'school_corridor', // 薄暗い廊下
    nextScene: 'chapter1_4',
  },
  'chapter1_4': {
    text: '「ほら、開かねーじゃん。ただの噂だ」\nアキがドアノブをガチャガチャ回すが、鍵がかかっている。',
    sfxKey: 'door_rattle', // ドアノブ
    nextScene: 'chapter1_5',
  },
  'chapter1_5': {
    text: 'ユウがホッとした瞬間だった。\n...ドン。\n扉の奥から、何かがぶつかるような鈍い音がした。',
    sfxKey: 'door_bang_once', // 奥から鈍い音
    vibration: 'medium',
    choices: [
      { text: '「今の音、何だ？」', nextScene: 'triggerAd:rewarded:chapter2_A' },
      { text: '「気のせいだろ」と強がる', nextScene: 'triggerAd:rewarded:chapter2_B' },
      { text: 'ユウを脅かす', nextScene: 'triggerAd:rewarded:chapter2_C' },
    ],
  },

  // --- 第2章: 赤いピアノ (リワード広告後) ---
  'chapter2_A': { // 「今の音、何だ？」
    text: '俺の言葉に、ユウは泣きそうだ。\n「もう帰ろう！」\n「うるせえな、次行くぞ。次は音楽室だ」アキは音を無視した。',
    nextScene: 'chapter2_music_room',
  },
  'chapter2_B': { // 「気のせいだろ」
    text: '俺は強がったが、冷や汗が止まらない。\n「だよな！ 次行こうぜ、音楽室！」アキも無理に明るく振る舞った。',
    nextScene: 'chapter2_music_room',
  },
  'chapter2_C': { // ユウを脅かす
    text: '「うわっ！ 中に誰かいるぞ！」\n「ひぃっ！」ユウが腰を抜かした。\n「やめろよアキ！」…アキじゃなくて俺が言ったんだった。',
    nextScene: 'chapter2_music_room',
  },
  'chapter2_music_room': {
    text: '音楽室。七不思議の二つ目、「誰も弾いていないのに鳴るピアノ」。\n部屋は静かだ。',
    bgImageKey: 'music_room', // 音楽室
    bgmKey: 'school_ambient', // BGM継続
    nextScene: 'chapter2_piano',
  },
  'chapter2_piano': {
    text: 'ピアノの上には「エリーゼのために」の楽譜が開かれている。\n鍵盤には、血糊のような赤黒いシミがこびりついていた。',
    choices: [
      { text: 'ピアノを弾いてみる', nextScene: 'chapter3_play_piano' },
      { text: '楽譜を閉じる', nextScene: 'chapter3_close_score' },
      { text: '部屋を出る', nextScene: 'chapter3_leave_room' },
    ],
  },

  // --- 第3章: 鏡の少女 ---
  'chapter3_play_piano': {
    text: '俺は鍵盤に触れた。\n...ポロン。\nひどく調子の狂った音が響いた。',
    sfxKey: 'piano_single_note',
    nextScene: 'chapter3_jumpscare',
  },
  'chapter3_close_score': {
    text: '俺が楽譜に手をかけた瞬間だった。',
    nextScene: 'chapter3_jumpscare',
  },
  'chapter3_leave_room': {
    text: '「気味悪いな、もう行こうぜ」\n俺がドアに手をかけた瞬間だった。',
    nextScene: 'chapter3_jumpscare',
  },
  'chapter3_jumpscare': {
    text: '...ッ！\n「キャハハハハ！！」\n甲高い少女の笑い声が響き、ピアノの鍵盤がめちゃくちゃに叩かれた！',
    sfxKey: 'piano_crash_laugh', // 鍵盤連打と笑い声
    vibration: 'heavy',
    nextScene: 'chapter3_toilet',
  },
  'chapter3_toilet': {
    text: '俺たちは音楽室を飛び出し、3階の女子トイレに来ていた。\n「あそこ絶対何かいる！」ユウはパニックだ。',
    bgImageKey: 'school_toilet', // 古いトイレ
    nextScene: 'chapter3_mirror',
  },
  'chapter3_mirror': {
    text: '「ここが“合わせ鏡”のトイレか…」アキが鏡を覗き込む。\n「やめろよ、鏡の中に引き込まれるって…！」',
    nextScene: 'chapter3_mirror_2',
  },
  'chapter3_mirror_2': {
    text: 'ユウが止めるのも聞かず、アキが手鏡を取り出し、合わせ鏡を作った。\n鏡の奥、無限に続く暗闇の中に……一瞬、知らない少女が映った。',
    bgImageKey: 'mirror_reflection', // 鏡のアップ（少女の影）
    sfxKey: 'whisper', // 囁き声
    nextScene: 'chapter3_find_diary',
  },
  'chapter3_find_diary': {
    text: '恐怖で動けない中、一番奥の個室のドアが「ギィ…」と開いた。\n床に、古い生徒手帳が落ちている。',
    choices: [
      { text: '生徒手帳を拾う', nextScene: 'triggerAd:interstitial:chapter3_read_diary' },
    ],
  },
  'chapter3_read_diary': { // インタースティシャル広告後
    text: '手帳の名前は「高橋 玲子」。\n『ピアノが弾きたい。でも"先生"が怖い』\n『"先生"がまた私を閉じ込めた。鏡の中に隠れた』',
    bgImageKey: 'diary_page', // 手帳のページ
    nextScene: 'chapter4_start',
  },

  // --- 第4章: "先生" ---
  'chapter4_start': {
    text: '「"先生"…？」\nアキが呟く。「そういえば“開かずの間”って理科室じゃなくて校長室だったかも」',
    bgImageKey: 'school_corridor',
    nextScene: 'chapter4_principal_room',
  },
  'chapter4_principal_room': {
    text: '校長室は鍵が開いていた。\n壁に古い集合写真が飾られている。そこには…顔が黒く塗りつぶされた教師が写っていた。',
    bgImageKey: 'teacher_photo', // 集合写真
    nextScene: 'chapter4_broadcast',
  },
  'chapter4_broadcast': {
    text: 'その瞬間。\nジジ…というノイズの後、校内放送のスピーカーから「エリーゼのために」が流れ始めた。',
    bgmKey: 'piano_elise_distorted', // 歪んだエリーゼのために
    vibration: 'light',
    nextScene: 'chapter4_knock',
  },
  'chapter4_knock': {
    text: 'ドン！ドン！ドン！ドン！\n校長室のドアが、外から激しく叩かれている！\n「"先生"だ…！手帳の…！」ユウが叫んだ。',
    sfxKey: 'door_bang_heavy', // 激しいノック
    vibration: 'heavy',
    choices: [
      { text: '机の下に隠れる', nextScene: 'chapter5_hide' },
      { text: '窓から逃げる（1階）', nextScene: 'chapter5_escape' },
    ],
  },

  // --- 第5章: 真相 ---
  'chapter5_hide': {
    text: '俺たちは机の下に隠れた。\nドアが開く音がする。\nゆっくりとした革靴の足音が、近づいてくる…。',
    sfxKey: 'footsteps_slow',
    nextScene: 'chapter5_truth',
  },
  'chapter5_escape': {
    text: '俺たちは窓ガラスを割り、外へ転がり出た。\n校舎の窓から、あの"先生"が俺たちを無表情で見下ろしていた。',
    nextScene: 'ending_bad_escape', // BAD END
  },
  'chapter5_truth': {
    text: '足音は目の前で止まった。\n…しかし、何も起こらない。\n代わりに、遠くからピアノの音が聞こえる。音楽室だ。',
    bgmKey: 'piano_elise_sad', // 悲しいエリーゼのために
    nextScene: 'chapter5_music_room_final',
  },
  'chapter5_music_room_final': {
    text: '恐る恐る音楽室へ戻ると、ピアノの前にあの少女「高橋 玲子」の霊が座っていた。\n彼女が弾いていたんだ。',
    bgImageKey: 'ghost_girl', // 少女の霊
    nextScene: 'chapter5_confront',
  },
  'chapter5_confront': {
    text: '少女がゆっくりとこちらを振り向く。\n「あなたたちも…"先生"の仲間…？」',
    choices: [
      { text: '「違う、俺たちは…」', nextScene: 'ending_true' },
      { text: '怖くて声が出ない', nextScene: 'ending_bad_silent' },
    ],
  },

  // --- エンディング ---
  'ending_bad_escape': { // 逃亡END
    text: '俺たちは旧校舎から逃げ出した。\n翌日、旧校舎は火事で全焼したという。原因は不明。\n俺たちは、二度とあの場所の話をしなかった。',
    bgmKey: 'ending_bad',
    nextScene: 'triggerAd:interstitial:Home', // ホームに戻る
  },
  'ending_bad_silent': { // 沈黙END
    text: '俺たちが何も言えずにいると、少女の顔が憎悪に歪んだ。\n「ウソツキ…！」\nそこで、俺の意識は途切れた。',
    sfxKey: 'scream',
    vibration: 'heavy',
    nextScene: 'triggerAd:interstitial:Home', // ホームに戻る
  },
  'ending_true': { // TRUE END
    text: '「俺たちは、あなたのピアノを聞きに来ただけだ」\n俺がそう言うと、少女は悲しそうに微笑んだ。\n「…ありがとう」\n朝の光が差し込み、少女の姿は消えていた。',
    bgmKey: 'ending_true',
    nextScene: 'triggerAd:interstitial:Home', // ホームに戻る
  },
};