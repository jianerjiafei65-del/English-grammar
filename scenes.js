// 場面別フレーズのデータ（日常英会話の14場面）
// 各行：[英文, 日本語訳, 文法のポイント]

const SCENES = [
  {
    id: "greeting",
    title: "挨拶",
    desc: "会ったとき・別れるときのひと言。",
    phrases: [
      ["Good morning! Did you sleep well?", "おはよう！よく眠れた？", "Did + 主語 + 動詞の原形 で過去の疑問文。"],
      ["Hi, how's your day going?", "やあ、今日はどう？", "how's は how is の短縮形。進行形で「今の調子」をたずねます。"],
      ["It's been a while!", "しばらくぶりだね！", "It's been は It has been（現在完了）の短縮形です。"],
      ["Good to see you again.", "また会えてうれしいです。", "文頭の It is が省略された形です。"],
      ["Take care.", "気をつけてね。", "動詞の原形で始まる命令文。別れ際の決まり文句です。"],
      ["Have a nice weekend!", "よい週末を！", "Have a nice 〜! で「よい〜を」。命令文の形です。"]
    ]
  },
  {
    id: "self-intro",
    title: "自己紹介",
    desc: "名前・住んでいる所・仕事・好きなことを伝える。",
    phrases: [
      ["Hi, I'm Kenta. Please call me Ken.", "ケンタです。ケンと呼んでください。", "call + 人 + 呼び名 は第5文型 SVOC（me = Ken）。"],
      ["I live in Yokohama with my family.", "家族と横浜に住んでいます。", "live は第1文型 SV。in 〜・with 〜 は修飾語です。"],
      ["I'm a nurse at a local hospital.", "地元の病院で看護師をしています。", "I = a nurse の第2文型 SVC。仕事は a + 職業名 で言えます。"],
      ["I've lived here for five years.", "ここに住んで5年になります。", "現在完了（継続）＋ for + 期間。"],
      ["I'm into photography these days.", "最近は写真にはまっています。", "be into 〜 で「〜に夢中だ」というくだけた言い方です。"],
      ["I'm happy to be here.", "ここに来られてうれしいです。", "happy to 〜 の不定詞は、感情の原因「〜して」を表します。"]
    ]
  },
  {
    id: "aizuchi",
    title: "相づち",
    desc: "話を聞いていることを伝える短い返事。",
    phrases: [
      ["Oh, really?", "えっ、本当？", "上がり調子で言うと驚きや興味を表せます。"],
      ["That makes sense.", "なるほど、納得です。", "make sense で「筋が通る・理解できる」。"],
      ["I know what you mean.", "わかります。", "what you mean は「あなたが言いたいこと」（関係代名詞 what）。"],
      ["No way!", "うそでしょ！", "強い驚きを表すくだけた表現です。"],
      ["That's too bad.", "それは残念だね。", "相手のよくない知らせに返すひと言です。"],
      ["Exactly.", "まさにそのとおり。", "副詞ひと言で強い同意を表します。"]
    ]
  },
  {
    id: "small-talk",
    title: "雑談・フリートーク",
    desc: "会話を広げる質問と話題。",
    phrases: [
      ["What did you do last weekend?", "先週末は何をしたの？", "疑問詞 + did + 主語 + 原形 の過去の疑問文。"],
      ["Are you busy these days?", "最近忙しい？", "be動詞の疑問文（you = busy の SVC）。"],
      ["Have you been anywhere fun recently?", "最近どこか楽しいところへ行った？", "have been で経験・最近の出来事。anywhere は疑問文でよく使います。"],
      ["I watched a great movie yesterday.", "昨日すごくいい映画を見たよ。", "watch の過去形 watched。第3文型 SVO。"],
      ["What kind of music do you like?", "どんな音楽が好き？", "What kind of + 名詞 で「どんな種類の〜」。"],
      ["How's work going?", "仕事の調子はどう？", "How's 〜 going? は物事の進み具合をたずねる形です。"]
    ]
  },
  {
    id: "weather",
    title: "天気・季節の会話",
    desc: "初対面でも使いやすい定番の話題。",
    phrases: [
      ["It's really sunny today.", "今日は本当に晴れているね。", "天気を表す文の主語は it。第2文型 SVC です。"],
      ["It's supposed to rain tomorrow.", "明日は雨らしいよ。", "be supposed to 〜 で「〜する予定だ・〜らしい」。"],
      ["It's getting warmer day by day.", "日に日に暖かくなってきたね。", "get + 比較級 の進行形で「だんだん〜になっている」。"],
      ["The cherry blossoms are beautiful this year.", "今年は桜がきれいだね。", "主語が複数なので are。cherry blossoms = beautiful の SVC。"],
      ["I don't like humid weather.", "蒸し暑い天気は苦手です。", "一般動詞の否定文は don't + 原形。"],
      ["Which do you like better, summer or winter?", "夏と冬、どっちが好き？", "Which 〜 better, A or B? で2つを比べてたずねます。"]
    ]
  },
  {
    id: "family",
    title: "家族・友人について話す",
    desc: "家族構成や友人との関係を説明する。",
    phrases: [
      ["I'm the oldest of three children.", "3人きょうだいの一番上です。", "最上級 the oldest of 〜（〜の中で一番年上）。"],
      ["My sister is two years younger than me.", "妹は私より2歳年下です。", "比較級の前に two years を置いて差を表します。"],
      ["My dad loves gardening.", "父はガーデニングが大好きです。", "動名詞 gardening が love の目的語。主語が3人称単数なので loves。"],
      ["How many people are there in your family?", "何人家族ですか？", "How many + 複数名詞 + are there? で数をたずねます。"],
      ["I've known him since we were kids.", "彼とは子どものころからの知り合いです。", "現在完了（継続）＋ since 〜（〜以来）。"],
      ["My friend who lives in Canada is visiting me next month.", "カナダに住む友達が来月遊びに来ます。", "who は関係代名詞。決まった予定は現在進行形でも表せます。"]
    ]
  },
  {
    id: "restaurant",
    title: "食事・レストランでの会話",
    desc: "席に着いてから会計までのやりとり。",
    phrases: [
      ["A table for two, please.", "2人です。（席をお願いします）", "名詞 + please だけで、ていねいなお願いになります。"],
      ["Could I have some water, please?", "お水をいただけますか。", "Could I have 〜? は Can I have 〜? よりていねいな頼み方です。"],
      ["What's today's special?", "今日のおすすめ料理は何ですか？", "special は名詞で「特別料理・日替わり」。"],
      ["I'll have the same.", "私も同じものを。", "注文するときは I'll have 〜 がよく使われます。"],
      ["Is this spicy?", "これは辛いですか？", "be動詞の疑問文（this = spicy の SVC）。"],
      ["Can we pay separately?", "別々に払えますか？", "can の疑問文。separately は副詞「別々に」。"]
    ]
  },
  {
    id: "shopping",
    title: "買い物での会話",
    desc: "店員とのやりとり・値段や支払い。",
    phrases: [
      ["I'm just looking, thanks.", "見ているだけです、ありがとう。", "現在進行形で「今〜しているところ」。声をかけられたときの返事です。"],
      ["Do you have this in a smaller size?", "これの小さいサイズはありますか？", "比較級 smaller で「もっと小さい」。in + サイズ・色 で「〜の」。"],
      ["How much is this jacket?", "このジャケットはいくらですか？", "How much is 〜? で値段をたずねます。"],
      ["Can I try it on?", "試着してもいいですか？", "try on の目的語が代名詞（it）のときは、try と on の間に入れます。"],
      ["I'll take it.", "これにします。", "その場で決めたことは will で表します。"],
      ["Do you accept credit cards?", "クレジットカードは使えますか？", "accept は「受け付ける」。第3文型 SVO の疑問文。"]
    ]
  },
  {
    id: "health",
    title: "体調・健康の会話",
    desc: "具合を伝える・相手を気づかう。",
    phrases: [
      ["I have a headache.", "頭が痛いです。", "have a + 症状 で「〜がある」。a stomachache（腹痛）なども同じ形です。"],
      ["I think I caught a cold.", "風邪をひいたみたいです。", "caught は catch の過去形。I think のあとに文が続きます。"],
      ["You should get some rest.", "少し休んだほうがいいよ。", "助動詞 should で助言を表します。"],
      ["Are you feeling better now?", "もう具合はよくなった？", "better は good / well の比較級。進行形で今の体調をたずねます。"],
      ["I've been sleeping well lately.", "最近よく眠れています。", "現在完了進行形（have been + -ing）で、最近まで続いていることを表します。"],
      ["I try to walk every day.", "毎日歩くようにしています。", "try to 〜 で「〜しようとする・〜するよう心がける」。"]
    ]
  },
  {
    id: "hobby",
    title: "趣味・余暇の会話",
    desc: "好きなことや休日の過ごし方。",
    phrases: [
      ["What do you like to do on weekends?", "週末は何をするのが好き？", "like to 〜 の不定詞は名詞的用法「〜すること」。"],
      ["I enjoy playing the guitar.", "ギターを弾くのが好きです。", "enjoy のあとは動名詞（-ing）。× enjoy to play"],
      ["I started learning yoga last year.", "去年ヨガを習い始めました。", "start + 動名詞 で「〜し始める」。"],
      ["I'm a big fan of baseball.", "野球の大ファンです。", "a big fan of 〜 で「〜の大ファン」。"],
      ["How long have you been doing it?", "どれくらい続けているの？", "How long + 現在完了進行形 で期間をたずねます。"],
      ["I'd love to try that someday.", "いつかやってみたいな。", "I'd love to 〜（I would love to）は want to のやわらかい言い方です。"]
    ]
  },
  {
    id: "thanks",
    title: "感謝・お礼を伝える",
    desc: "お礼と、お礼への返事。",
    phrases: [
      ["Thank you so much for your help.", "手伝ってくれて本当にありがとう。", "Thank you for + 名詞 で「〜をありがとう」。"],
      ["Thanks for coming today.", "今日は来てくれてありがとう。", "前置詞 for のあとは動名詞（coming）。"],
      ["I really appreciate it.", "本当に感謝しています。", "appreciate は「ありがたく思う」。目的語 it が必要です。"],
      ["That's very kind of you.", "ご親切にありがとう。", "It's kind of you（to 〜）で「〜してくれてありがとう」。"],
      ["You're welcome.", "どういたしまして。", "お礼を言われたときの基本の返事です。"],
      ["No problem.", "いいよ、気にしないで。", "くだけた返事。お礼にもお詫びにも使えます。"]
    ]
  },
  {
    id: "invite",
    title: "誘う・断る",
    desc: "誘い方と、受ける・断る返事。",
    phrases: [
      ["Would you like to have lunch together?", "一緒にお昼を食べませんか？", "Would you like to 〜? はていねいな誘い方です。"],
      ["How about going to the beach on Sunday?", "日曜日に海へ行くのはどう？", "How about のあとは動名詞（going）。"],
      ["Let's meet at the station at six.", "6時に駅で会おう。", "Let's + 原形 で「〜しよう」。"],
      ["Sure, I'd love to!", "もちろん、ぜひ！", "I'd love to のあとの動詞は、くり返さず省略できます。"],
      ["I'm sorry, but I have plans that day.", "ごめん、その日は予定があるんだ。", "have plans で「予定がある」。理由を添えるとやわらかく断れます。"],
      ["Maybe next time.", "また今度ね。", "断ったあとに添えるひと言です。"]
    ]
  },
  {
    id: "directions",
    title: "道案内・場所を聞く",
    desc: "道をたずねる・教える。",
    phrases: [
      ["Excuse me, where is the nearest station?", "すみません、一番近い駅はどこですか？", "nearest は near の最上級。"],
      ["How do I get to the museum?", "博物館へはどう行けばいいですか？", "get to 〜 で「〜に着く」。"],
      ["Go straight and turn left at the second corner.", "まっすぐ行って、2つ目の角を左に曲がってください。", "道案内は命令文で言うのが普通です。"],
      ["It's next to the post office.", "郵便局の隣です。", "next to 〜 で「〜の隣に」。"],
      ["Is it within walking distance?", "歩いて行ける距離ですか？", "within walking distance で「歩いて行ける範囲に」。"],
      ["Could you show me on the map?", "地図で教えてもらえますか？", "Could you 〜? はていねいな依頼です。"]
    ]
  },
  {
    id: "travel",
    title: "旅行の際のコミュニケーション",
    desc: "ホテル・駅・観光地でのやりとり。",
    phrases: [
      ["I'd like to check in, please.", "チェックインをお願いします。", "I'd like to 〜 は I want to 〜 のていねいな言い方です。"],
      ["What time is breakfast?", "朝食は何時ですか？", "What time is 〜? で時刻をたずねます。"],
      ["Could you take a picture of us?", "写真を撮っていただけますか？", "take a picture of 〜 で「〜の写真を撮る」。"],
      ["I'm here on vacation.", "休暇で来ています。", "入国審査で旅行の目的を聞かれたときにも使えます。"],
      ["Which platform does the train leave from?", "その電車は何番線から出ますか？", "疑問詞が前に出ると、前置詞 from は文末に残ります。"],
      ["Where can I buy a ticket?", "切符はどこで買えますか？", "疑問詞 + can + 主語 + 原形 の疑問文。"]
    ]
  }
];
