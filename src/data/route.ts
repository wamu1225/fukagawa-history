export interface RouteStop {
  id: string;
  order: number;
  name: string;
  area: string;
  category: 'canal' | 'context';
  whatWasHere: string;
  whatYouSeeToday: string;
  articleId: string;
  lat: number;
  lng: number;
}

// 緯度経度は公表されている駅・施設の座標、または住所（丁目）と徒歩分数から
// 実在の地点に対して概算した値。測量精度の座標ではなく、実座標にもとづく
// 相対位置の目安として扱う（詳細は figures-data.ts のmap図キャプション参照）。
export const routeStops: RouteStop[] = [
  {
    id: 'onagigawa',
    order: 1,
    name: '小名木川',
    area: '清澄白河の北側',
    category: 'canal',
    whatWasHere: '慶長年間の開削と記される、行徳の塩を江戸へ運ぶための運河です。開削者とされる小名木四郎兵衛の詳細は分かっていません。',
    whatYouSeeToday: '埋め立てられていない、今も水面が続く運河です。全長約4,900m、川幅は約26〜50mです。',
    articleId: 'onagigawa',
    lat: 35.6798,
    lng: 139.7975,
  },
  {
    id: 'saito-an',
    order: 2,
    name: '採荼庵跡（さいとあんあと）',
    area: '清澄白河、深川1丁目8付近',
    category: 'context',
    whatWasHere: '松尾芭蕉が「おくのほそ道」へ旅立つ前に身を寄せた、門人である杉山杉風の別荘。旅立ちは舟で隅田川をのぼる水路だった。',
    whatYouSeeToday: '海辺橋のたもとの説明板が、跡地の目印になっている。',
    articleId: 'saito-an',
    lat: 35.6805,
    lng: 139.7982,
  },
  {
    id: 'fukagawa-edo-museum',
    order: 3,
    name: '深川江戸資料館',
    area: '白河1丁目',
    category: 'context',
    whatWasHere:
      '江戸時代末期の深川佐賀町、隅田川と小名木川の合流部に近い水運の要衝を実物大で再現した資料館。運河そのものではないが、運河に面した町がどう機能していたかを伝える。',
    whatYouSeeToday:
      '肥料問屋、船宿、水茶屋・床店、長屋を実寸で復元した屋内展示。',
    articleId: 'fukagawa-edo-museum',
    lat: 35.6811,
    lng: 139.7988,
  },
  {
    id: 'sendaibori',
    order: 4,
    name: '仙台堀川親水公園',
    area: '清澄〜東陽',
    category: 'canal',
    whatWasHere: '深川の中心部を東西に貫いていた運河。大横川との合流部より東側が昭和53年（1978年）から埋め立てられ、川幅を7分の1に狭めて公園になった（西側は今も川）。',
    whatYouSeeToday: '水路と園路が細長く続く、江東区で最初の親水公園（昭和61年完成）。',
    articleId: 'sendaibori-furuishiba',
    lat: 35.6735,
    lng: 139.8065,
  },
  {
    id: 'furuishiba',
    order: 5,
    name: '古石場川親水公園',
    area: '牡丹〜古石場',
    category: 'canal',
    whatWasHere: '牡丹・古石場を流れていた水路。親水公園は延長0.8km、面積1.6ha。',
    whatYouSeeToday: '牡丹2丁目から古石場2丁目にかけて、牡丹園・バラ園・アジサイが並び、海水の流れる水路が続く細長い公園。',
    articleId: 'sendaibori-furuishiba',
    lat: 35.6715,
    lng: 139.8028,
  },
  {
    id: 'aburabori',
    order: 6,
    name: '油堀川跡（首都高速9号深川線）と和倉橋親柱',
    area: '門前仲町',
    category: 'canal',
    whatWasHere: '別名「十五間川」。川幅十五間（およそ27m）。元禄期に開かれ、両岸に油問屋が集まった。昭和50年（1975年）に埋め立てられた。',
    whatYouSeeToday: '頭上を走る首都高速9号深川線の高架。富岡八幡宮の北側、高架下には昭和4年（1929年）竣工の和倉橋の親柱2基が、江東区指定の文化財として今も保存されている。',
    articleId: 'aburabori-shutoko',
    lat: 35.6716,
    lng: 139.7975,
  },
  {
    id: 'tomioka-hachimangu',
    order: 7,
    name: '富岡八幡宮',
    area: '富岡、門前仲町',
    category: 'context',
    whatWasHere: '寛永4年（1627年）創建の神社。江戸勧進相撲の発祥地であり、伊能忠敬が測量の旅の前に参拝したと伝わる場所。和倉橋跡のすぐ南に位置する。',
    whatYouSeeToday: '境内に残る横綱力士碑などの相撲関連の碑石群と、大鳥居横に立つ伊能忠敬の銅像。',
    articleId: 'tomioka-hachimangu',
    lat: 35.6719,
    lng: 139.7996,
  },
  {
    id: 'ooyokogawa',
    order: 8,
    name: '大横川（東富橋周辺）',
    area: '門前仲町の南側',
    category: 'canal',
    whatWasHere: '北十間川から隅田川まで全長6.52kmを南北に流れる運河。明暦の大火のあとの開拓事業で整備が進み、古くは「横堀」と呼ばれた。',
    whatYouSeeToday: '埋め立てられず今も水面が続く現役の川。練兵衛橋から東富橋まで約270本の桜並木が続き、春には和船が運航される。',
    articleId: 'ooyokogawa',
    lat: 35.6706,
    lng: 139.7973,
  },
  {
    id: 'heikyugawa',
    order: 9,
    name: '平久川（平久橋）',
    area: '牡丹〜木場1丁目',
    category: 'canal',
    whatWasHere: '右岸の平井新田、左岸の久左衛門新田という両岸の地名から一字ずつ取って名付けられた運河。汐浜運河から仙台堀川まで全長1.13km。',
    whatYouSeeToday: '昭和2年（1927年）架設、関東大震災の復興橋梁である平久橋（橋長32.0m）が今も架かる。',
    articleId: 'heikyugawa',
    lat: 35.6698,
    lng: 139.8062,
  },
  {
    id: 'kiba-park',
    order: 10,
    name: '木場公園',
    area: '木場',
    category: 'canal',
    whatWasHere: '元禄14年（1701年）から材木商が造成した貯木場。材木を水に浮かべて保管する広大な水面と掘割を持っていた。',
    whatYouSeeToday: '広大な緑地の木場公園（1992年開園）。すぐそばの「木場親水公園」では、貯木場の掘割そのものを整備し直した水路と、川並の像や木製の太鼓橋が残る。',
    articleId: 'kiba',
    lat: 35.6732,
    lng: 139.8084,
  },
];
