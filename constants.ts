import { EntrepreneurType, Question, ResultContent } from './types';

export const QUESTIONS: Question[] = [
  // Type A
  { id: 'A-1', type: EntrepreneurType.A, text: 'まだ世の中にない新しいサービスや仕組みを考えるのが大好きだ。' },
  { id: 'A-2', type: EntrepreneurType.A, text: '細かい実務作業よりも、将来の大きなビジョンを語る方がワクワクする。' },
  { id: 'A-3', type: EntrepreneurType.A, text: 'リスクがあっても、誰もやったことがないことに挑戦したい。' },
  { id: 'A-4', type: EntrepreneurType.A, text: 'ルーチンワーク（決まりきった作業）はすぐに飽きてしまう。' },
  { id: 'A-5', type: EntrepreneurType.A, text: '「変わってるね」と言われることは褒め言葉だと思う。' },
  // Type B
  { id: 'B-1', type: EntrepreneurType.B, text: '自分が動くよりも、人が動く「仕組み」や「マニュアル」を作りたい。' },
  { id: 'B-2', type: EntrepreneurType.B, text: '無茶な急成長よりも、計画的で着実な利益の積み上げを重視する。' },
  { id: 'B-3', type: EntrepreneurType.B, text: 'チーム内の役割分担や、メンバーの管理・調整が得意だ。' },
  { id: 'B-4', type: EntrepreneurType.B, text: 'トラブルが起きないよう、事前にリスクを洗い出して対策する方だ。' },
  { id: 'B-5', type: EntrepreneurType.B, text: 'カリスマ性よりも、安心感や信頼性が自分の武器だと思う。' },
  // Type C
  { id: 'C-1', type: EntrepreneurType.C, text: '経営管理よりも、現場で手を動かして商品・サービスを作り続けたい。' },
  { id: 'C-2', type: EntrepreneurType.C, text: '自分のスキルや専門知識には絶対的な自信がある。' },
  { id: 'C-3', type: EntrepreneurType.C, text: 'クオリティのためなら、時間や手間を惜しまずこだわり抜きたい。' },
  { id: 'C-4', type: EntrepreneurType.C, text: '大規模な拡大よりも、「自分にしかできない仕事」を高く評価されたい。' },
  { id: 'C-5', type: EntrepreneurType.C, text: '自分が納得できない商品を売るくらいなら、売らないほうがマシだ。' },
  // Type D
  { id: 'D-1', type: EntrepreneurType.D, text: '初対面の人と打ち解けたり、人脈を広げたりするのが得意だ。' },
  { id: 'D-2', type: EntrepreneurType.D, text: 'じっくり考える前に、まず行動して走りながら修正するタイプだ。' },
  { id: 'D-3', type: EntrepreneurType.D, text: '流行やトレンドには敏感で、儲かりそうな話にはすぐに反応する。' },
  { id: 'D-4', type: EntrepreneurType.D, text: '良いものを作れば売れるのではなく、どう売るか（見せ方）が重要だと思う。' },
  { id: 'D-5', type: EntrepreneurType.D, text: '失敗してもあまり落ち込まず、「次に行こう」と切り替えが早い。' },
];

export const RESULTS: Record<EntrepreneurType, ResultContent> = {
  [EntrepreneurType.A]: {
    type: EntrepreneurType.A,
    catchphrase: '妄想爆発！',
    title: '宇宙人系ビジョナリー',
    strength: '呼吸するように「世界を変える」と言えるメンタルの強さと、人を巻き込む謎の引力。',
    characteristics: 'あなたは、スティーブ・ジョブズの生まれ変わりか、ただの妄想癖のある人です。「こんな未来があったら最高じゃん！」と語っている時が人生のピーク。あなたの瞳には常に「まだ見ぬ景色」が映っていますが、足元のゴミには気づきません。',
    weakness: 'Excelを開くと蕁麻疹が出る。「領収書？ なにそれ美味しいの？」',
    deathPatternTitle: '「夢はデカいが金がない」＆「社員の脳みそショート」',
    deathPatternDesc: '「金儲けなんて後からついてくる！」と豪語して、本当にお金がついてこなくて預金残高がゼロになるパターンです。また、朝言ったことと夜言うことが180度違うため、優秀な右腕が「もう無理です…ついていけません」と静かに去っていきます。気づけば周りにはイエスマンしかいません。',
    prescription: 'あなたの「壮大なポエム」を「金になる計画」に翻訳してくれる、地味で口うるさいパートナーを雇って、その人に通帳を預けてください。',
    partnerType: EntrepreneurType.B,
  },
  [EntrepreneurType.B]: {
    type: EntrepreneurType.B,
    catchphrase: '石橋を叩いて粉砕！',
    title: '鉄壁の管理職',
    strength: '最悪の事態を想定するネガティブ…いや、リスク管理能力と、カオスを整える整理整頓力。',
    characteristics: 'あなたは、ビジネス界の学級委員長。「仕組み化」「マニュアル」「PDCA」という言葉を聞くとご飯が3杯食べられます。あなたの辞書に「無計画」という文字はありません。チームが崩壊しないのは、あなたが裏で地味な調整をしているおかげです。',
    weakness: '「とりあえずやってみよう」と言われると、恐怖で震えが止まらなくなる。',
    deathPatternTitle: '「準備運動だけで終了」＆「分析しすぎのフリーズ状態」',
    deathPatternDesc: '「念のため」の準備に時間をかけすぎて、商品を出す頃にはブームが終わっている悲劇のパターンです。完璧な計画書を作ることに命をかけすぎて、いざ出陣！という時にはもうライフがゼロ。競合他社が泥だらけで走っているのを、綺麗な服を着たまま指をくわえて見ることになります。',
    prescription: '「準備完了！」と思う前の「完成度60点」で世に出す勇気を持ってください。死にはしません。',
    partnerType: EntrepreneurType.D, // Ideally someone with action, D is good. Or A. Prompt implies D is "Sales Monster" which helps.
  },
  [EntrepreneurType.C]: {
    type: EntrepreneurType.C,
    catchphrase: 'こだわり変態！',
    title: '孤高の職人',
    strength: '神は細部に宿ると信じるオタク気質と、変態的（褒め言葉）なクオリティ追求力。',
    characteristics: 'あなたは、頑固なラーメン屋の店主。「俺が納得できない商品は客に出さねぇ！」と叫んで鍋をひっくり返すタイプです。あなたの作るモノは確かに素晴らしい。しかし、あなたが工房に引きこもっている間、世間はあなたの存在を1ミリも知りません。',
    weakness: '「営業？ 良いものなら勝手に売れるだろ？」という、現代社会では通用しない幻想を抱いている。',
    deathPatternTitle: '「自己満の極み」＆「知られざる名店（閉店済み）」',
    deathPatternDesc: 'こだわりすぎて原価が販売価格を超えてしまう、あるいは「ここを直したい」と発売を延期し続け、資金が尽きるパターンです。また、誰にも仕事を任せられないため、注文が増えるとあなたが過労で倒れ、そこでビジネス・オーバー。',
    prescription: 'あなたの作品を「金に変える」のが得意な、口の上手い営業マンと手を組んでください。そして、その人が売ってくるまで工房から出ないでください。',
    partnerType: EntrepreneurType.D,
  },
  [EntrepreneurType.D]: {
    type: EntrepreneurType.D,
    catchphrase: '口から生まれた！',
    title: '特攻隊長プロモーター',
    strength: '砂漠で砂を売るほどの口の上手さと、考える前に足が出る野生の勘。',
    characteristics: 'あなたは、歩くパワースポット。初対面の人と3分で親友になり、5分後には何かを売りつけている才能があります。トレンドに敏感で「これ儲かりそう！」という匂いを嗅ぎつける嗅覚は犬並み。失敗しても「ま、いっか！次いこ！」と3秒で立ち直ります。',
    weakness: '契約書を読むと眠くなる。「細かいことは後で！」と言って、後で地獄を見る。',
    deathPatternTitle: '「ザル勘定で黒字倒産」＆「信用スコア急降下」',
    deathPatternDesc: '勢いで受注しまくった結果、現場がパンクして納期遅れが多発。「話が違う！」とクレームの嵐になり、築き上げた信用が一夜にして崩壊するパターンです。売上はあるのに、なぜか手元に現金がない。あれ？なんで？（使い込んだからです）',
    prescription: 'あなたの首に鈴をつけて管理してくれる、怖い経理担当を雇ってください。そしてハンコはあなたが持たないでください。',
    partnerType: EntrepreneurType.B,
  },
};