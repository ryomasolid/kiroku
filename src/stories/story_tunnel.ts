import { StoryData } from '../types';

// 作品ID: tunnel
export const storyData: StoryData = {
  // --- 第1章: 進入 ---
  'chapter1_start': {
    text: '深夜の山道。近道を選んだのが間違いだった。\n目の前に、暗い口を開けているのは「鳴神トンネル」。',
    bgImageKey: 'tunnel_entrance', // トンネル入口
    bgmKey: 'tunnel_ambient', // 不気味な環境音
    nextScene: 'chapter1_2',
  },
  'chapter1_2': {
    text: '「気味悪いな…」\n意を決してトンネルに進入すると、車のラジオに「ザー…」というノイズが混じり始めた。',
    sfxKey: 'radio_noise', // ラジオノイズ
    nextScene: 'chapter1_3',
  },
  'chapter1_3': {
    text: 'トンネルのちょうど真ん中あたり。\n「ガクン…！」\n突然車が激しく揺れ、エンジンが停止した。',
    sfxKey: 'engine_stall', // エンジン停止音
    vibration: 'heavy',
    nextScene: 'chapter1_4',
  },
  'chapter1_4': {
    text: 'パニックでキーを回す。だが、エンジンはかからない。\n次の瞬間、ヘッドライトと車内灯が「プツン」と音を立てて消えた。',
    sfxKey: 'light_off', // 電気の消える音
    nextScene: 'chapter1_5',
  },
  'chapter1_5': {
    text: '完全な闇と静寂。\nスマホの電波も「圏外」だ。\nここにいても埒が明かない。',
    choices: [
      { text: 'トンネルの出口（前方）へ歩く', nextScene: 'triggerAd:rewarded:chapter2_A' },
      { text: '来た道（後方）へ引き返す', nextScene: 'triggerAd:rewarded:chapter2_B' },
    ],
  },

  // --- 第2章: 水音 (リワード広告後) ---
  'chapter2_A': {
    text: 'スマホのライトを頼りに、出口へ向かって歩き始めた。\nポタ…ポタ…\n天井から水滴が落ちる音だけが響く。',
    bgImageKey: 'tunnel_dark', // 暗いトンネル内部
    sfxKey: 'water_drip', // 水滴
    nextScene: 'chapter2_common',
  },
  'chapter2_B': {
    text: 'こんな場所、一刻も早く抜け出したい。\nスマホのライトを頼りに、来た道を戻り始めた。\nポタ…ポタ…',
    bgImageKey: 'tunnel_dark',
    sfxKey: 'water_drip',
    nextScene: 'chapter2_common',
  },
  'chapter2_common': {
    text: '壁は湿ったコンクリートで、ひび割れだらけだ。\nその時、暗闇の奥から音が聞こえた。\n…ピチャ…ピチャ…',
    sfxKey: 'water_splash_slow', // ゆっくりとした水音
    nextScene: 'chapter2_3',
  },
  'chapter2_3': {
    text: '水たまりを歩くような音だ。\n俺以外に誰かいるのか？\n「すみませーん！」\n声は、反響するだけだった。',
    nextScene: 'chapter2_4',
  },
  'chapter2_4': {
    text: '音は止まない。それどころか、だんだんこちらに近づいてくる。\nピチャ…ピチャ…ピチャ…',
    sfxKey: 'water_splash_normal', // 少し近づく
    vibration: 'light',
    choices: [
      { text: 'ライトを音のする方へ向ける', nextScene: 'chapter3_light_on' },
      { text: '息を潜めて隠れる', nextScene: 'chapter3_hide' },
    ],
  },

  // --- 第3章: "返して" ---
  'chapter3_light_on': {
    text: '俺はスマホのライトを前方に向けた。\nそこには…誰もいない。\nだが、音はすぐ側で止まった。',
    nextScene: 'chapter3_voice',
  },
  'chapter3_hide': {
    text: '俺は慌ててライトを消し、壁のくぼみに身を隠した。\n音はすぐ目の前を通り過ぎていった。\n…誰もいないのに。',
    nextScene: 'chapter3_voice',
  },
  'chapter3_voice': {
    text: '「…かえして…」\n耳元で、少女のような囁き声がした。',
    sfxKey: 'whisper_kaeshite', // 「かえして」
    vibration: 'medium',
    nextScene: 'chapter3_find',
  },
  'chapter3_find': {
    text: 'パニックになり、転びそうになる。\n足元に何か柔らかいものを踏んだ。\nライトで照らすと、それは泥だらけの古いお守りだった。',
    bgImageKey: 'omamori_mud', // 泥だらけのお守り
    choices: [
      { text: 'お守りを拾う', nextScene: 'triggerAd:interstitial:chapter3_read' },
    ],
  },
  'chapter3_read': { // インタースティシャル広告後
    text: 'お守りには「美咲」という名前が書かれている。\nひどく濡れていて、生臭い匂いがした。',
    nextScene: 'chapter4_start',
  },

  // --- 第4章: 過去の記憶 ---
  'chapter4_start': {
    text: 'お守りをポケットに入れた瞬間、頭に映像が流れ込んできた。\n『大雨の日』『トンネルに逃げ込む少女』『鉄砲水』',
    bgImageKey: 'flood_flashback', // 鉄砲水のイメージ
    sfxKey: 'water_flood', // 鉄砲水の音
    vibration: 'heavy',
    nextScene: 'chapter4_2',
  },
  'chapter4_2': {
    text: '…過去にここで事故があったのか。\nあの声は、その時の…？\n「かえして！ かえして！」\n声が怒りに変わった！',
    sfxKey: 'scream_kaeshite', // 叫び声
    nextScene: 'chapter4_3',
  },
  'chapter4_3': {
    text: 'ピチャピチャピチャ！\nあの水音が、猛烈な勢いでこちらに向かってくる！',
    sfxKey: 'water_splash_fast', // 速い水音
    choices: [
      { text: 'お守りを投げる', nextScene: 'chapter5_throw' },
      { text: 'お守りを持って出口へ走る', nextScene: 'chapter5_run' },
    ],
  },

  // --- 第5章: 出口 ---
  'chapter5_throw': {
    text: '俺は「これか！」とお守りを暗闇へ投げ捨てた。\nピタリ、と音が止んだ。\n「…みつけた…」',
    sfxKey: 'whisper_mitsuketa', // 「みつけた」
    nextScene: 'chapter5_exit',
  },
  'chapter5_run': {
    text: '俺はとにかく出口へ向かって走った。\nだが、水音はすぐ背後に迫っている。\n「まて…！ かえして！」',
    nextScene: 'ending_bad_caught', // BAD END
  },
  'chapter5_exit': {
    text: '俺は必死で走った。\n前方に出口の光が見える。\nトンネルを転がり出ると、そこは朝だった。',
    bgImageKey: 'tunnel_exit_morning', // 朝のトンネル出口
    bgmKey: 'ending_true',
    nextScene: 'chapter5_ending_true',
  },
  'chapter5_ending_true': {
    text: '振り返っても、トンネルは暗く静まり返っている。\n…車はどうしよう。\nポケットに手を入れると、泥だらKEのお守りが入っていた。\n…投げ捨てたはずなのに。',
    nextScene: 'triggerAd:interstitial:Home', // TRUE END (ホラー風味)
  },

  // --- エンディング ---
  'ending_bad_caught': { // 捕まるEND
    text: '足首を掴まれた。冷たい、水浸しの手だった。\n「みつけた」\n俺はそのまま、暗い水の中へ引きずり込まれた。',
    sfxKey: 'scream_male',
    vibration: 'heavy',
    nextScene: 'triggerAd:interstitial:Home', // ホームに戻る
  },
};